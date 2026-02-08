/**
 * Módulo de Análise com IA – planilhas e dados de BI
 * Upload de CSV/Excel + análise inteligente
 */

import { Router } from 'express';
import multer from 'multer';
import XLSX from 'xlsx';

const router = Router();

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (_, file, cb) => {
    const allowed = [
      'text/csv',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ];
    const ext = (file.originalname || '').toLowerCase();
    if (
      allowed.includes(file.mimetype) ||
      ext.endsWith('.csv') ||
      ext.endsWith('.xlsx') ||
      ext.endsWith('.xls')
    ) {
      cb(null, true);
    } else {
      cb(new Error('Apenas CSV e Excel (.xlsx, .xls) são permitidos'));
    }
  },
});

function parseFile(buffer, filename) {
  const ext = (filename || '').toLowerCase();
  let workbook;

  if (ext.endsWith('.csv')) {
    const str = buffer.toString('utf-8');
    workbook = xlsxRead(str, { type: 'string', raw: true });
  } else {
    workbook = xlsxRead(buffer, { type: 'buffer' });
  }

  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const data = xlsxUtils.sheet_to_json(sheet, { header: 1, defval: '' });

  if (!data || data.length === 0) {
    return { rows: [], headers: [], preview: [] };
  }

  const headers = data[0].map((h, i) => String(h || '').trim() || `Col_${i + 1}`);
  const rows = data.slice(1).map((row) => {
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = row[i] !== undefined && row[i] !== null ? row[i] : '';
    });
    return obj;
  });

  const preview = rows.slice(0, 10);

  return { headers, rows, preview, totalRows: rows.length };
}

function computeStats(data) {
  const { headers, rows } = data;
  const stats = { numerics: {}, sample: {} };

  headers.forEach((h) => {
    const vals = rows.map((r) => r[h]).filter((v) => v !== '' && v != null);
    const nums = vals.map((v) => parseFloat(String(v).replace(/[^\d,.-]/g, '').replace(',', '.'))).filter((n) => !isNaN(n));
    if (nums.length > 0) {
      stats.numerics[h] = {
        min: Math.min(...nums),
        max: Math.max(...nums),
        avg: nums.reduce((a, b) => a + b, 0) / nums.length,
        count: nums.length,
      };
    }
    stats.sample[h] = vals.slice(0, 5);
  });

  return stats;
}

function generateFallbackAnalysis(data, question) {
  const { headers, rows } = data;
  const totalRows = data.totalRows ?? rows?.length ?? 0;
  const stats = computeStats(data);

  let text = `**Resumo dos dados**\n\n`;
  text += `- **Total de registros:** ${totalRows}\n`;
  text += `- **Colunas:** ${headers.join(', ')}\n\n`;

  if (Object.keys(stats.numerics).length > 0) {
    text += `**Indicadores numéricos:**\n`;
    Object.entries(stats.numerics).slice(0, 5).forEach(([col, s]) => {
      text += `- ${col}: mínimo ${s.min.toFixed(1)}, máximo ${s.max.toFixed(1)}, média ${s.avg.toFixed(1)}\n`;
    });
  }

  if (question) {
    text += `\n**Sobre sua pergunta:** "${question}"\n\n`;
    if (question.toLowerCase().includes('risco') || question.toLowerCase().includes('crítico')) {
      text += `Com base nos dados, identifique colunas relacionadas a indicadores de risco (ex.: ocorrências, incidentes, IMRE) e priorize os registros com valores mais altos. Recomenda-se reforço de monitoramento nas regiões com maior concentração.\n`;
    } else if (question.toLowerCase().includes('tendência') || question.toLowerCase().includes('evolução')) {
      text += `Analise as colunas temporais e numéricas para identificar tendências. Valores em aumento podem indicar necessidade de ações preventivas.\n`;
    } else {
      text += `Para uma análise mais detalhada, a IA pode processar perguntas específicas sobre os dados quando a integração com modelo de linguagem estiver configurada.\n`;
    }
  }

  return text;
}

async function callOpenAI(systemPrompt, userContent) {
  try {
    const { default: OpenAI } = await import('openai');
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return null;

    const openai = new OpenAI({ apiKey });
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userContent },
      ],
      max_tokens: 1500,
      temperature: 0.3,
    });

    return completion.choices[0]?.message?.content?.trim() || null;
  } catch (err) {
    console.error('[AI] Erro OpenAI:', err.message);
    return null;
  }
}

router.post('/upload', upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Nenhum arquivo enviado' });
    }

    const parsed = parseFile(req.file.buffer, req.file.originalname);
    const stats = computeStats(parsed);
    const rowsForAnalysis = parsed.rows.slice(0, 100);

    res.json({
      filename: req.file.originalname,
      headers: parsed.headers,
      totalRows: parsed.totalRows,
      preview: parsed.preview,
      rows: rowsForAnalysis,
      stats,
    });
  } catch (err) {
    console.error('[AI] Erro upload:', err);
    res.status(500).json({ error: err.message || 'Erro ao processar arquivo' });
  }
});

router.post('/analyze', async (req, res) => {
  try {
    const { data, question } = req.body;

    if (!data || !data.headers || !data.rows) {
      return res.status(400).json({ error: 'Dados inválidos. Faça upload de uma planilha primeiro.' });
    }

    const stats = computeStats(data);
    const totalRows = data.totalRows ?? data.rows?.length ?? 0;
    const dataContext = JSON.stringify(
      {
        headers: data.headers,
        totalRows,
        stats,
        sample: data.rows?.slice(0, 20) || [],
      },
      null,
      2
    );

    const systemPrompt = `Você é um analista de dados do SIGPREO (Sistema Integrado de Gestão Preditiva da Energisa).
Analise os dados fornecidos e responda de forma objetiva e acionável.
Contexto: dados de distribuição elétrica, ocorrências, IMRE, zonas de risco, municípios.
Use linguagem técnica porém acessível. Inclua recomendações quando relevante.`;

    const userContent = question
      ? `Dados:\n${dataContext}\n\nPergunta do usuário: ${question}`
      : `Analise estes dados e forneça um resumo executivo com principais insights e recomendações:\n\n${dataContext}`;

    const aiResponse = await callOpenAI(systemPrompt, userContent);
    const analysis = aiResponse || generateFallbackAnalysis(data, question);

    res.json({
      analysis,
      source: aiResponse ? 'openai' : 'fallback',
    });
  } catch (err) {
    console.error('[AI] Erro analyze:', err);
    res.status(500).json({ error: err.message || 'Erro na análise' });
  }
});

export const aiAnalyzerRouter = router;
