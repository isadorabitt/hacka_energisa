import { Router } from 'express';
import { query, useMockDb } from '../../db/connection.js';
import { mockZones } from '../../db/mockData.js';
import { mockMunicipios, mockIMRE } from '../../db/mockCore.js';
import {
  VARIACAO_PERCENTUAL,
  VARIACAO_POR_ESTADO,
  MAPA_IMRE,
  OCORRENCIAS_POR_TIPO,
  EVOLUCAO_IMRE,
  EFFICIENCY,
  ANALISE_DIARIA,
  ANALISE_PREDITIVA,
} from '../../../../shared/sigpreoData.js';

/** Mapeamento zona id -> municipio id (mockZones) */
const ZONA_MUNICIPIO = {
  1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11,
  12: 12, 13: 13, 14: 14, 15: 15, 16: 16, 17: 17, 18: 18, 19: 20, 20: 21, 21: 22,
  22: 23, 23: 24, 24: 25, 25: 26, 26: 27, 27: 28, 28: 29, 29: 30, 30: 31, 31: 32,
  32: 33, 33: 34, 34: 35, 35: 36, 36: 37, 37: 38,
};

export const dashboardRouter = Router();

function buildSummaryFromZones(zones) {
  const byLevel = zones.reduce((acc, z) => {
    acc[z.risk_level] = (acc[z.risk_level] || 0) + 1;
    return acc;
  }, {});
  const totalIncidents = zones.reduce((s, z) => s + (z.predicted_incidents || 0), 0);
  const critical = byLevel.critical || 0;
  const high = byLevel.high || 0;
  const totalZonasAltoCritico = critical + high;

  // Chamados preventivos = incidents + zonas prioritárias (ação proativa)
  const chamadosPreventivos = totalIncidents + totalZonasAltoCritico;

  // Ranking municípios por IMRE (top 8)
  const ranking = mockMunicipios
    .map((m) => {
      const imreData = mockIMRE(m.id);
      return {
        nome: `${m.nome} (${m.uf})`,
        imre: imreData.indice,
        risco: imreData.classificacao === 'CRÍTICO' ? 'critico' : imreData.classificacao === 'MÉDIO' ? 'medio' : 'baixo'
      };
    })
    .sort((a, b) => b.imre - a.imre)
    .slice(0, 8);

  const ZONA_UF = {
    'Subestação Cuiabá Norte': 'MT', 'Subestação Uberlândia': 'MG', 'Subestação Belém': 'PA',
    'Subestação João Pessoa': 'PB', 'Subestação Curitiba': 'PR', 'Subestação Rio de Janeiro': 'RJ',
    'Subestação Ribeirão Preto': 'SP'
  };

  const zonasCriticas = zones
    .filter((z) => z.risk_level === 'critical')
    .map((z) => ({ nome: z.name, nivel: 'critico', uf: ZONA_UF[z.name] || '' }));

  const alertasRecentes = [
    { texto: `Alerta IMRE em ${ranking[0]?.nome || 'Rio de Janeiro (RJ)'}`, hora: '14:32' },
    { texto: `Chamado preventivo ${zonasCriticas[0]?.nome || 'Subestação Belém'} (${zonasCriticas[0]?.uf || 'PA'})`, hora: '13:15' },
    { texto: `Manutenção agendada ${ranking[2]?.nome || 'Campina Grande (PB)'}`, hora: '11:45' },
    { texto: `Monitoramento ${ranking[6]?.nome || 'Uberlândia (MG)'}`, hora: '10:22' },
    { texto: `Vistoria ${ranking[4]?.nome || 'Ribeirão Preto (SP)'}`, hora: '09:18' },
    { texto: 'Inspeção programada Subestação Curitiba (PR)', hora: '08:45' },
    { texto: 'Relatório de anomalia Rede Campina Grande (PB)', hora: '08:12' },
    { texto: 'Revisão trimestral Belém (PA)', hora: '07:30' }
  ];

  return {
    zones: {
      total: zones.length,
      byLevel: byLevel,
      critical,
      high,
      medium: byLevel.medium || 0,
      low: byLevel.low || 0
    },
    incidents: { total: totalIncidents, bySeverity: {} },
    chamadosPreventivos,
    variacaoPercentual: VARIACAO_PERCENTUAL,
    ranking,
    zonasCriticas,
    alertasRecentes,
    ocorrenciasPorTipo: OCORRENCIAS_POR_TIPO,
    evolucaoIMRE: EVOLUCAO_IMRE,
    mapaImre: MAPA_IMRE,
    metrics: [],
    efficiency: EFFICIENCY
  };
}

function buildAnaliseLocal(municipioId, uf) {
  const totalIncidents = mockZones.reduce((s, z) => s + (z.predicted_incidents || 0), 0);
  const totalZonas = mockZones.length;

  let municipiosAlvo, local, imreData, zonasAlvo, incidentsAlvo;

  if (uf) {
    municipiosAlvo = mockMunicipios.filter(m => m.uf === uf);
    if (!municipiosAlvo.length) return null;
    const ids = municipiosAlvo.map(m => m.id);
    zonasAlvo = mockZones.filter(z => ids.includes(ZONA_MUNICIPIO[z.id]));
    incidentsAlvo = zonasAlvo.reduce((s, z) => s + (z.predicted_incidents || 0), 0);
    const imreMedio = municipiosAlvo.reduce((s, m) => s + mockIMRE(m.id).indice, 0) / municipiosAlvo.length;
    const clas = imreMedio >= 5 ? 'CRÍTICO' : imreMedio >= 2 ? 'MÉDIO' : 'BAIXO';
    local = { id: null, nome: `Estado ${uf}`, uf, classificacao: clas };
    imreData = { indice: Math.round(imreMedio * 100) / 100, classificacao: clas };
  } else if (municipioId) {
    const municipio = mockMunicipios.find(m => m.id === municipioId);
    if (!municipio) return null;
    municipiosAlvo = [municipio];
    imreData = mockIMRE(municipioId);
    zonasAlvo = mockZones.filter(z => ZONA_MUNICIPIO[z.id] === municipioId);
    incidentsAlvo = zonasAlvo.reduce((s, z) => s + (z.predicted_incidents || 0), 0);
    local = { ...municipio, classificacao: imreData.classificacao };
  } else {
    return { local: { id: null, nome: 'Brasil', uf: null, classificacao: null }, precisaReforco: false, analiseDiaria: ANALISE_DIARIA, analisePreditiva: ANALISE_PREDITIVA, variacaoEstado: null };
  }

  const fator = totalIncidents > 0 && incidentsAlvo > 0
    ? incidentsAlvo / totalIncidents
    : 0.03 + (imreData.indice / 100);
  const imrePct = imreData.indice / 10;

  const analiseDiaria = {
    ocorrencias24h: Math.max(1, Math.round(ANALISE_DIARIA.ocorrencias24h * fator)),
    variacao24h: imreData.classificacao === 'CRÍTICO' ? 5 : imreData.classificacao === 'MÉDIO' ? -3 : -8,
    alertasCriticos: zonasAlvo.filter(z => z.risk_level === 'critical').length || (imreData.classificacao === 'CRÍTICO' ? 1 : 0),
    zonasComIntervencao: Math.max(1, Math.round(zonasAlvo.length * 0.4)),
    chamadosPreventivosExecutados: Math.max(0, Math.round(ANALISE_DIARIA.chamadosPreventivosExecutados * fator)),
    tempoMedioResposta: parseFloat((ANALISE_DIARIA.tempoMedioResposta * (0.8 + imrePct * 0.2)).toFixed(1)),
  };

  const basePrevisao = Math.round(incidentsAlvo * 0.4);
  const variacoes = [0.9, 1.1, 1.3, 1.0, 0.95, 0.85];
  const analisePreditiva = ANALISE_PREDITIVA.map((d, i) => {
    const variacao = variacoes[i] || 1;
    const previsao = Math.max(1, Math.round(basePrevisao * variacao));
    const risco = previsao >= 5 ? 'alto' : previsao >= 3 ? 'medio' : 'baixo';
    const zonas = Math.min(zonasAlvo.length || 1, Math.max(1, Math.round(d.zonas * fator)));
    return { ...d, previsao, risco, zonas };
  });

  const temAlertaAlto = analisePreditiva.some((d) => d.risco === 'alto');
  const zonaCritica = zonasAlvo.some((z) => z.risk_level === 'critical');
  const precisaReforco = imreData.classificacao === 'CRÍTICO' || temAlertaAlto || zonaCritica;

  const variacaoEstado = uf ? (VARIACAO_POR_ESTADO[uf] ?? 0) : null;

  return {
    local,
    precisaReforco,
    analiseDiaria,
    analisePreditiva,
    variacaoEstado,
    municipiosNoEstado: uf ? municipiosAlvo.length : null,
  };
}

dashboardRouter.get('/analise-local', (req, res) => {
  try {
    const municipioId = req.query.municipio ? parseInt(req.query.municipio, 10) : null;
    const uf = (req.query.uf || '').toString().toUpperCase().trim() || null;

    if (!useMockDb) {
      const loc = municipioId ? mockMunicipios.find(m => m.id === municipioId) : uf ? { id: null, nome: `Estado ${uf}`, uf } : { id: null, nome: 'Brasil', uf: null };
      return res.json({
        local: loc ? { ...loc, classificacao: null } : { id: null, nome: 'Brasil', uf: null, classificacao: null },
        precisaReforco: false,
        analiseDiaria: ANALISE_DIARIA,
        analisePreditiva: ANALISE_PREDITIVA,
      });
    }

    if (!municipioId && !uf) {
      return res.json({
        local: { id: null, nome: 'Brasil', uf: null, classificacao: null },
        precisaReforco: false,
        analiseDiaria: ANALISE_DIARIA,
        analisePreditiva: ANALISE_PREDITIVA,
      });
    }

    const result = buildAnaliseLocal(municipioId, uf);
    if (!result) {
      return res.status(404).json({ error: 'Local não encontrado' });
    }
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao carregar análise local' });
  }
});

dashboardRouter.get('/summary', async (_, res) => {
  try {
    if (useMockDb) {
      return res.json(buildSummaryFromZones(mockZones));
    }
    const [zones, incidents, metrics] = await Promise.all([
      query('SELECT risk_level, COUNT(*) as count FROM risk_zones GROUP BY risk_level'),
      query('SELECT severity, COUNT(*) as count FROM incidents WHERE status = $1 GROUP BY severity', ['open']),
      query('SELECT metric_key, metric_value, recorded_at FROM operational_metrics ORDER BY recorded_at DESC LIMIT 10')
    ]);

    const riskByLevel = Object.fromEntries(zones.rows.map(r => [r.risk_level, parseInt(r.count)]));
    const incidentsBySeverity = Object.fromEntries(incidents.rows.map(r => [r.severity, parseInt(r.count)]));

    res.json({
      zones: {
        total: zones.rows.reduce((a, r) => a + parseInt(r.count), 0),
        byLevel: riskByLevel,
        critical: riskByLevel.critical || 0,
        high: riskByLevel.high || 0,
        medium: riskByLevel.medium || 0,
        low: riskByLevel.low || 0
      },
      incidents: {
        total: incidents.rows.reduce((a, r) => a + parseInt(r.count), 0),
        bySeverity: incidentsBySeverity
      },
      metrics: metrics.rows,
      efficiency: EFFICIENCY
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao carregar dashboard' });
  }
});
