import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { query, useMockDb } from '../../db/connection.js';
import { authMiddleware } from '../auth/auth.middleware.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsDir = path.join(__dirname, '../../../uploads'); // backend/uploads
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, uploadsDir),
  filename: (_, file, cb) => cb(null, `denuncia-${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_')}`)
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

function classificarRiscoMock(descricao) {
  const d = (descricao || '').toLowerCase();
  if (/incêndio|fogo|eletrocução|choque|acidente|grave|urgente|perigo/.test(d)) return 'critico';
  if (/poste|inclinado|quebrado|queda|cabo|solto|exposto|fio|desnudo|vegetação|árvore/.test(d)) return 'alto';
  if (/luz|apagada|falta|energia|instável/.test(d)) return 'medio';
  return 'baixo';
}

function gerarProtocolo() {
  const ano = new Date().getFullYear();
  const seq = String(Math.floor(Math.random() * 99999)).padStart(5, '0');
  return `DEN-${ano}-${seq}`;
}

export const denunciaRouter = Router();

// POST /denuncia - Público (canal comunitário)
denunciaRouter.post('/', upload.single('imagem'), async (req, res) => {
  try {
    const descricao = req.body.descricao || '';
    const lat = req.body.latitude ? parseFloat(req.body.latitude) : null;
    const lng = req.body.longitude ? parseFloat(req.body.longitude) : null;

    const classificacao_risco = classificarRiscoMock(descricao);
    const protocolo = gerarProtocolo();

    let imagem_url = null;
    if (req.file) {
      imagem_url = `/uploads/${path.basename(req.file.filename)}`;
    }

    if (!useMockDb) {
      await query(
        `INSERT INTO denuncias_comunitarias (protocolo, descricao, imagem_url, latitude, longitude, classificacao_risco, status)
         VALUES ($1, $2, $3, $4, $5, $6, 'aberta')`,
        [protocolo, descricao, imagem_url, lat, lng, classificacao_risco]
      );
    } else {
      mockDenuncias.push({
        protocolo,
        descricao,
        imagem_url,
        latitude: lat,
        longitude: lng,
        classificacao_risco,
        status: 'aberta',
        created_at: new Date().toISOString()
      });
    }

    res.status(201).json({
      protocolo,
      descricao,
      imagem_url,
      latitude: lat,
      longitude: lng,
      classificacao_risco,
      status: 'aberta',
      mensagem: 'Denúncia registrada com sucesso. Anote seu protocolo.'
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao registrar denúncia' });
  }
});

// Denúncias mock – Energisa em múltiplos estados
let mockDenuncias = [
  { protocolo: 'DEN-2025-00001', descricao: 'Poste inclinado na rua Principal', imagem_url: null, latitude: -7.1195, longitude: -34.8450, classificacao_risco: 'alto', status: 'ordem_gerada', created_at: '2025-02-01T10:00:00Z', ordem_tipo: 'inspecao', ordem_responsavel: 'João Silva', ordem_finalidade: 'Vistoria para avaliar estabilidade do poste e risco de queda.', ordem_gerada_em: '2025-02-02T08:15:00Z' },
  { protocolo: 'DEN-2025-00002', descricao: 'Luz apagada há 3 dias no bairro Centro', imagem_url: null, latitude: -7.2306, longitude: -35.8811, classificacao_risco: 'medio', status: 'em_analise', created_at: '2025-02-03T14:00:00Z' },
  { protocolo: 'DEN-2025-00003', descricao: 'Árvore encostando na rede elétrica', imagem_url: null, latitude: -22.9068, longitude: -43.1729, classificacao_risco: 'alto', status: 'ordem_gerada', created_at: '2025-02-04T09:15:00Z', ordem_tipo: 'poda', ordem_responsavel: 'Maria Santos', ordem_finalidade: 'Poda de emergência para evitar contato com a rede e risco de curto.', ordem_gerada_em: '2025-02-05T06:30:00Z' },
  { protocolo: 'DEN-2025-00004', descricao: 'Fio desnudo em área pública', imagem_url: null, latitude: -1.4560, longitude: -48.5039, classificacao_risco: 'critico', status: 'ordem_gerada', created_at: '2025-02-05T11:30:00Z', ordem_tipo: 'reparo', ordem_responsavel: 'Carlos Mendes', ordem_finalidade: 'Reparo urgente. Fio exposto representa risco de eletrocução.', ordem_gerada_em: '2025-02-05T14:00:00Z' },
  { protocolo: 'DEN-2025-00005', descricao: 'Intermitência de energia', imagem_url: null, latitude: -25.4284, longitude: -49.2733, classificacao_risco: 'medio', status: 'concluida', created_at: '2025-02-05T16:00:00Z' },
  { protocolo: 'DEN-2025-00006', descricao: 'Poste quebrado após temporal', imagem_url: null, latitude: -15.6014, longitude: -56.0979, classificacao_risco: 'alto', status: 'ordem_gerada', created_at: '2025-02-06T08:45:00Z', ordem_tipo: 'reparo', ordem_responsavel: 'Ana Oliveira', ordem_finalidade: 'Substituição do poste danificado e verificação da rede.', ordem_gerada_em: '2025-02-06T12:20:00Z' },
  { protocolo: 'DEN-2025-00007', descricao: 'Transformador com barulho estranho', imagem_url: null, latitude: -10.9472, longitude: -37.0731, classificacao_risco: 'medio', status: 'ordem_gerada', created_at: '2025-02-06T14:20:00Z', ordem_tipo: 'vistoria', ordem_responsavel: 'Pedro Costa', ordem_finalidade: 'Vistoria técnica para identificar anomalia no transformador.', ordem_gerada_em: '2025-02-07T09:00:00Z' },
  { protocolo: 'DEN-2025-00008', descricao: 'Cabo solto próximo à escola', imagem_url: null, latitude: -21.1695, longitude: -47.8099, classificacao_risco: 'critico', status: 'ordem_gerada', created_at: '2025-02-07T07:00:00Z', ordem_tipo: 'reparo', ordem_responsavel: 'Administrador SIGPREO', ordem_finalidade: 'Atendimento à denúncia de cabo solto. Verificar condições de segurança e realizar reparo.', ordem_gerada_em: '2025-02-07T10:30:00Z' },
  { protocolo: 'DEN-2025-00009', descricao: 'Arvoredo em contato com rede em zona rural', imagem_url: null, latitude: -12.8717, longitude: -38.7569, classificacao_risco: 'alto', status: 'ordem_gerada', created_at: '2025-02-06T11:00:00Z', ordem_tipo: 'poda', ordem_responsavel: 'Maria Santos', ordem_finalidade: 'Limpeza da faixa de servidão e poda preventiva.', ordem_gerada_em: '2025-02-07T07:45:00Z' }
];

// GET /denuncia/consulta/:protocolo - Consulta pública (comunitário)
denunciaRouter.get('/consulta/:protocolo', async (req, res) => {
  try {
    const { protocolo } = req.params;
    if (useMockDb) {
      const d = mockDenuncias.find((x) => x.protocolo.toUpperCase() === protocolo.toUpperCase());
      if (!d) return res.status(404).json({ error: 'Protocolo não encontrado' });
      return res.json({
        protocolo: d.protocolo,
        status: d.status,
        classificacao_risco: d.classificacao_risco,
        descricao: d.descricao
      });
    }
    const { rows } = await query(
      'SELECT protocolo, status, classificacao_risco, descricao FROM denuncias_comunitarias WHERE protocolo = $1',
      [protocolo]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Protocolo não encontrado' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao consultar protocolo' });
  }
});

// GET /denuncia - Lista (protegido)
denunciaRouter.get('/', authMiddleware, async (req, res) => {
  try {
    const { risco, status } = req.query;

    if (useMockDb) {
      let list = [...mockDenuncias];
      if (risco) list = list.filter((d) => d.classificacao_risco === risco);
      if (status) list = list.filter((d) => d.status === status);
      return res.json(list);
    }

    let sql = 'SELECT * FROM denuncias_comunitarias WHERE 1=1';
    const params = [];
    let i = 1;
    if (risco) {
      sql += ` AND classificacao_risco = $${i}`;
      params.push(risco);
      i++;
    }
    if (status) {
      sql += ` AND status = $${i}`;
      params.push(status);
    }
    sql += ' ORDER BY created_at DESC';

    const { rows } = await query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao listar denúncias' });
  }
});

// PATCH /denuncia/:protocolo/ordem - Gerar Ordem Preventiva
denunciaRouter.patch('/:protocolo/ordem', authMiddleware, async (req, res) => {
  try {
    const { protocolo } = req.params;
    const { tipo, responsavel, finalidade } = req.body || {};

    if (useMockDb) {
      const idx = mockDenuncias.findIndex((d) => d.protocolo === protocolo);
      if (idx >= 0) {
        mockDenuncias[idx].status = 'ordem_gerada';
        mockDenuncias[idx].ordem_tipo = tipo;
        mockDenuncias[idx].ordem_responsavel = responsavel;
        mockDenuncias[idx].ordem_finalidade = finalidade;
        mockDenuncias[idx].ordem_gerada_em = new Date().toISOString();
      }
      return res.json({
        protocolo,
        status: 'ordem_gerada',
        mensagem: 'Ordem preventiva gerada',
        ordem: { tipo, responsavel, finalidade }
      });
    }

    await query(
      `UPDATE denuncias_comunitarias SET status = 'ordem_gerada' WHERE protocolo = $1 RETURNING *`,
      [protocolo]
    );
    res.json({ protocolo, status: 'ordem_gerada', mensagem: 'Ordem preventiva gerada' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao gerar ordem preventiva' });
  }
});
