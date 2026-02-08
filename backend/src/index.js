import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { authRouter } from './modules/auth/auth.routes.js';
import { riskRouter } from './modules/risk/risk.routes.js';
import { dashboardRouter } from './modules/dashboard/dashboard.routes.js';
import { municipiosRouter } from './modules/core/municipios.routes.js';
import { mapaRouter } from './modules/mapa/mapa.routes.js';
import { protocoloRouter } from './modules/protocolo/protocolo.routes.js';
import { denunciaRouter } from './modules/denuncia/denuncia.routes.js';
import { aiAnalyzerRouter } from './modules/ai-analyzer/ai-analyzer.routes.js';
import { authMiddleware } from './modules/auth/auth.middleware.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3010;

app.use(cors({ origin: ['http://localhost:5180', 'http://localhost:5181', 'http://localhost:5174', 'http://localhost:5175'], credentials: true }));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Rotas públicas
app.use('/api/auth', authRouter);

// Rotas protegidas
app.use('/api/dashboard', authMiddleware, dashboardRouter);
app.use('/api/risks', authMiddleware, riskRouter);
app.use('/api/municipios', authMiddleware, municipiosRouter);
app.use('/api/mapa', authMiddleware, mapaRouter);
app.use('/api/protocolo', protocoloRouter);
app.use('/api/denuncia', denunciaRouter);
app.use('/api/ai', authMiddleware, aiAnalyzerRouter);

app.get('/api/health', (_, res) => res.json({ status: 'ok', version: '1.0.0' }));

app.listen(PORT, () => {
  console.log(`⚡ SIGPREO API rodando em http://localhost:${PORT}`);
  if (!process.env.DATABASE_URL) {
    console.log('📦 Modo DEMO: sem PostgreSQL. Use admin@sigpreo.com.br / Energisa2025!');
  }
});
