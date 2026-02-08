import { Router } from 'express';
import { query, useMockDb } from '../../db/connection.js';
import { calculateIMRE } from '../core/imre.service.js';
import { mockMunicipios, mockIMRE } from '../../db/mockCore.js';

export const mapaRouter = Router();

const TIPOS_OCORRENCIA = ['falha_rede', 'sobrecarga', 'vegetação', 'manutenção', 'outro'];
const CLASSIFICACOES = ['BAIXO', 'MÉDIO', 'CRÍTICO'];

function getStatusOperacional(imre, ocorrencias) {
  if (imre >= 5 || ocorrencias >= 5) return 'crítico';
  if (imre >= 2 || ocorrencias >= 3) return 'alerta';
  return 'normal';
}

mapaRouter.get('/dashboard', async (req, res) => {
  try {
    const { periodo, tipo, classificacao } = req.query;

    if (useMockDb) {
      const pontos = mockMunicipios
        .filter((m) => m.latitude && m.longitude)
        .map((m) => {
          const imreData = mockIMRE(m.id);
          return {
            id: m.id,
            nome: m.nome,
            latitude: m.latitude,
            longitude: m.longitude,
            imre: imreData.indice,
            classificacao: imreData.classificacao,
            ocorrencias: imreData.componentes.ocorrencias + imreData.componentes.acidentes,
            status: getStatusOperacional(imreData.indice, imreData.componentes.ocorrencias + imreData.componentes.acidentes)
          };
        });

      let filtrado = pontos;
      if (classificacao) {
        filtrado = filtrado.filter((p) => p.classificacao === classificacao);
      }
      return res.json({ pontos: filtrado });
    }

    const { rows: municipios } = await query(
      'SELECT id, nome, latitude, longitude FROM municipios WHERE latitude IS NOT NULL AND longitude IS NOT NULL'
    );

    const pontos = [];
    for (const m of municipios) {
      const imre = await calculateIMRE(m.id, query);
      const { rows: ocorrenciasRes } = await query(
        `SELECT COUNT(*)::int as total FROM ocorrencias WHERE municipio_id = $1`,
        [m.id]
      );
      const { rows: acidentesRes } = await query(
        `SELECT COUNT(*)::int as total FROM acidentes WHERE municipio_id = $1`,
        [m.id]
      );
      const ocorrencias = (ocorrenciasRes[0]?.total || 0) + (acidentesRes[0]?.total || 0);

      pontos.push({
        id: m.id,
        nome: m.nome,
        latitude: parseFloat(m.latitude),
        longitude: parseFloat(m.longitude),
        imre: imre.valor,
        classificacao: imre.classificacao,
        ocorrencias,
        status: getStatusOperacional(imre.valor, ocorrencias)
      });
    }

    let filtrado = pontos;
    if (classificacao && CLASSIFICACOES.includes(classificacao)) {
      filtrado = filtrado.filter((p) => p.classificacao === classificacao);
    }

    res.json({ pontos: filtrado });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao carregar mapa' });
  }
});
