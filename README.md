# SIGPREO
## Plataforma Rede Sentinela

Sistema modular e escalável para concessionárias de energia, focado em:
- ⚡ **Gestão preditiva de risco elétrico**
- 🛡️ **Redução de acidentes**
- 📈 **Eficiência operacional**
- 🔌 **Preparação para integração com sensores inteligentes**

### Stack Tecnológica
- **Frontend:** React + Vite + TypeScript + Tailwind CSS + Leaflet
- **Backend:** Node.js + Express
- **Banco:** PostgreSQL (opcional - modo demo sem banco)
- **Autenticação:** JWT

- VIDEO DEMO : https://youtu.be/4-7YlI7dcxE

### Como executar

```bash
# Instalar dependências
npm run install:all

# Modo DEMO (funciona sem PostgreSQL!)
npm run dev

# Ou com PostgreSQL:
# 1. cp backend/.env.example backend/.env
# 2. Ajuste DATABASE_URL no .env
# 3. cd backend && npm run db:migrate
# 4. npm run dev
```

- **Frontend:** http://localhost:5180
- **Backend API:** http://localhost:3010

### Credenciais demo
- **Email:** admin@sigpreo.com.br
- **Senha:** Energisa2025!

### Arquitetura modular

```
sigpreo/
├── frontend/                 # React + Vite + Tailwind
│   └── src/
│       └── modules/
│           ├── auth/         # Login, JWT, AuthContext
│           ├── dashboard/    # Visão geral, KPIs
│           ├── layout/       # Sidebar, navegação
│           ├── map/         # Leaflet, zonas de risco
│           └── risks/       # Lista de zonas
├── backend/                  # Node.js + Express
│   └── src/
│       ├── db/              # Conexão, migrations, mock
│       └── modules/
│           ├── auth/        # Login, JWT, middleware
│           ├── dashboard/   # Resumo, métricas
│           └── risk/        # Zonas, incidentes
└── README.md
```
