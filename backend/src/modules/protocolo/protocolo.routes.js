import { Router } from 'express';
import { query, useMockDb } from '../../db/connection.js';
import { randomUUID } from 'crypto';
import { authMiddleware } from '../auth/auth.middleware.js';

export const protocoloRouter = Router();

// Rota pública para verificação via QR Code
protocoloRouter.get('/verificar/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (useMockDb) {
      return res.json({
        id_validacao: id,
        status: 'APROVADO',
        tipo_intervencao: '-',
        distancia_rede: '-',
        uso_epi: true,
        validacao_tecnica: true,
        created_at: new Date().toISOString()
      });
    }
    const { rows } = await query(
      'SELECT id_validacao, tipo_intervencao, distancia_rede, uso_epi, validacao_tecnica, status, created_at FROM protocolo_validacao WHERE id_validacao = $1',
      [id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Validação não encontrada' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar validação' });
  }
});

function calcularStatus(dados) {
  const { distancia_rede, uso_epi, validacao_tecnica } = dados;
  const dist = parseFloat(distancia_rede);

  if (!uso_epi || dist < 1) return 'REPROVADO';
  if (!validacao_tecnica || (dist >= 1 && dist < 3)) return 'REVISÃO';
  return 'APROVADO';
}

// Mock de protocolos (selos) gerados – Zona Segura
const mockProtocolos = [
  { id_validacao: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', tipo_intervencao: 'manutencao', distancia_rede: 4.5, uso_epi: true, validacao_tecnica: true, status: 'APROVADO', created_at: '2025-02-05T09:00:00Z' },
  { id_validacao: 'b2c3d4e5-f6a7-8901-bcde-f12345678901', tipo_intervencao: 'manutencao', distancia_rede: 5.2, uso_epi: true, validacao_tecnica: true, status: 'APROVADO', created_at: '2025-02-05T11:30:00Z' },
  { id_validacao: 'c3d4e5f6-a7b8-9012-cdef-123456789012', tipo_intervencao: 'emergencia', distancia_rede: 3.0, uso_epi: true, validacao_tecnica: true, status: 'APROVADO', created_at: '2025-02-06T08:15:00Z' },
  { id_validacao: 'd4e5f6a7-b8c9-0123-def0-234567890123', tipo_intervencao: 'substituicao', distancia_rede: 6.0, uso_epi: true, validacao_tecnica: true, status: 'APROVADO', created_at: '2025-02-06T14:20:00Z' },
  { id_validacao: 'e5f6a7b8-c9d0-1234-ef01-345678901234', tipo_intervencao: 'emergencia', distancia_rede: 2.5, uso_epi: true, validacao_tecnica: true, status: 'REVISÃO', created_at: '2025-02-07T07:45:00Z' },
  { id_validacao: 'f6a7b8c9-d0e1-2345-f012-456789012345', tipo_intervencao: 'nova_instalacao', distancia_rede: 7.0, uso_epi: true, validacao_tecnica: true, status: 'APROVADO', created_at: '2025-02-07T10:00:00Z' },
];

// GET /protocolo/lista - Lista protocolos gerados (protegido)
protocoloRouter.get('/lista', authMiddleware, async (req, res) => {
  try {
    const baseUrl = process.env.APP_URL || 'http://localhost:5180';
    if (useMockDb) {
      const lista = mockProtocolos.map((p) => ({
        ...p,
        url_selo: `${baseUrl}/protocolo/verificar/${p.id_validacao}`
      }));
      return res.json(lista);
    }
    const { rows } = await query(
      'SELECT id_validacao, tipo_intervencao, distancia_rede, uso_epi, validacao_tecnica, status, created_at FROM protocolo_validacao ORDER BY created_at DESC'
    );
    const lista = rows.map((r) => ({ ...r, url_selo: `${baseUrl}/protocolo/verificar/${r.id_validacao}` }));
    res.json(lista);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao listar protocolos' });
  }
});

protocoloRouter.post('/validar', authMiddleware, async (req, res) => {
  try {
    const { tipo_intervencao, distancia_rede, uso_epi, validacao_tecnica } = req.body;

    if (!tipo_intervencao || distancia_rede == null || uso_epi == null || validacao_tecnica == null) {
      return res.status(400).json({ error: 'Campos obrigatórios: tipo_intervencao, distancia_rede, uso_epi, validacao_tecnica' });
    }

    const status = calcularStatus({
      tipo_intervencao,
      distancia_rede: parseFloat(distancia_rede),
      uso_epi: !!uso_epi,
      validacao_tecnica: !!validacao_tecnica
    });

    const id_validacao = randomUUID();

    if (!useMockDb) {
      await query(
        `INSERT INTO protocolo_validacao (id_validacao, tipo_intervencao, distancia_rede, uso_epi, validacao_tecnica, status)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [id_validacao, tipo_intervencao, parseFloat(distancia_rede), !!uso_epi, !!validacao_tecnica, status]
      );
    }

    const baseUrl = process.env.APP_URL || 'http://localhost:5180';
    const urlSelo = `${baseUrl}/protocolo/verificar/${id_validacao}`;

    res.status(201).json({
      id_validacao,
      status,
      url_selo: urlSelo,
      dados: {
        tipo_intervencao,
        distancia_rede: parseFloat(distancia_rede),
        uso_epi: !!uso_epi,
        validacao_tecnica: !!validacao_tecnica
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao validar protocolo' });
  }
});

protocoloRouter.get('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    if (useMockDb) {
      return res.json({
        id_validacao: id,
        status: 'APROVADO',
        tipo_intervencao: '-',
        distancia_rede: '-',
        uso_epi: true,
        validacao_tecnica: true,
        created_at: new Date().toISOString()
      });
    }
    const { rows } = await query(
      'SELECT id_validacao, tipo_intervencao, distancia_rede, uso_epi, validacao_tecnica, status, created_at FROM protocolo_validacao WHERE id_validacao = $1',
      [id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Validação não encontrada' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar validação' });
  }
});
