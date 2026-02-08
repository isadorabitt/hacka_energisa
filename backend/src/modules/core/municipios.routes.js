import { Router } from 'express';
import { query, useMockDb } from '../../db/connection.js';
import { calculateIMRE, getRanking } from './imre.service.js';
import { mockMunicipios, mockIMRE } from '../../db/mockCore.js';

export const municipiosRouter = Router();

municipiosRouter.get('/:id/imre', async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }

    if (useMockDb) {
      const municipio = mockMunicipios.find((m) => m.id === id);
      if (!municipio) {
        return res.status(404).json({ error: 'Município não encontrado' });
      }
      const resultado = mockIMRE(id);
      return res.json(resultado);
    }

    const { rows } = await query('SELECT id, nome FROM municipios WHERE id = $1', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Município não encontrado' });
    }

    const imre = await calculateIMRE(id, query);
    const ranking = await getRanking(query);
    const posicao = ranking.find((r) => r.municipioId === id)?.posicao ?? null;
    const totalMunicipios = ranking.length;

    res.json({
      municipio: { id: rows[0].id, nome: rows[0].nome },
      indice: imre.valor,
      classificacao: imre.classificacao,
      componentes: imre.componentes,
      fatorSazonal: imre.fatorSazonal,
      ranking: {
        posicao,
        total: totalMunicipios,
        comparativo: ranking.slice(0, 10).map((r) => ({
          nome: r.nome,
          imre: r.imre,
          posicao: r.posicao
        }))
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao calcular IMRE' });
  }
});

municipiosRouter.get('/', async (req, res) => {
  try {
    if (useMockDb) {
      return res.json(mockMunicipios);
    }
    const { rows } = await query('SELECT id, nome, uf, codigo_ibge FROM municipios ORDER BY nome');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao listar municípios' });
  }
});
