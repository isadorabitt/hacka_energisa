import pg from 'pg';
import 'dotenv/config';

if (!process.env.DATABASE_URL) {
  console.log('⚠️ DATABASE_URL não definida. Pulando migrations.');
  process.exit(0);
}

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

const migrate = async () => {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        name VARCHAR(255) NOT NULL,
        role VARCHAR(50) DEFAULT 'operator',
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS risk_zones (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        latitude DECIMAL(10, 8) NOT NULL,
        longitude DECIMAL(11, 8) NOT NULL,
        risk_level VARCHAR(20) NOT NULL,
        description TEXT,
        predicted_incidents INTEGER DEFAULT 0,
        last_maintenance DATE,
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS incidents (
        id SERIAL PRIMARY KEY,
        zone_id INTEGER REFERENCES risk_zones(id),
        type VARCHAR(100) NOT NULL,
        severity VARCHAR(20) NOT NULL,
        description TEXT,
        latitude DECIMAL(10, 8),
        longitude DECIMAL(11, 8),
        status VARCHAR(50) DEFAULT 'open',
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS operational_metrics (
        id SERIAL PRIMARY KEY,
        metric_key VARCHAR(100) NOT NULL,
        metric_value DECIMAL(15, 4) NOT NULL,
        recorded_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS municipios (
        id SERIAL PRIMARY KEY,
        nome VARCHAR(255) NOT NULL,
        uf VARCHAR(2) NOT NULL,
        codigo_ibge VARCHAR(7) UNIQUE,
        latitude DECIMAL(10, 8),
        longitude DECIMAL(11, 8),
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS ocorrencias (
        id SERIAL PRIMARY KEY,
        municipio_id INTEGER NOT NULL REFERENCES municipios(id),
        tipo VARCHAR(100) NOT NULL,
        descricao TEXT,
        data DATE NOT NULL,
        severidade VARCHAR(20) DEFAULT 'media',
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS acidentes (
        id SERIAL PRIMARY KEY,
        municipio_id INTEGER NOT NULL REFERENCES municipios(id),
        tipo VARCHAR(100) NOT NULL,
        descricao TEXT,
        data DATE NOT NULL,
        vitimas INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS obras (
        id SERIAL PRIMARY KEY,
        municipio_id INTEGER NOT NULL REFERENCES municipios(id),
        tipo VARCHAR(100) NOT NULL,
        descricao TEXT,
        data_inicio DATE NOT NULL,
        data_fim DATE,
        status VARCHAR(50) DEFAULT 'em_andamento',
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS denuncias (
        id SERIAL PRIMARY KEY,
        municipio_id INTEGER NOT NULL REFERENCES municipios(id),
        tipo VARCHAR(100) NOT NULL,
        descricao TEXT,
        data DATE NOT NULL,
        status VARCHAR(50) DEFAULT 'aberta',
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS denuncias_comunitarias (
        id SERIAL PRIMARY KEY,
        protocolo VARCHAR(50) UNIQUE NOT NULL,
        descricao TEXT,
        imagem_url VARCHAR(500),
        latitude DECIMAL(10, 8),
        longitude DECIMAL(11, 8),
        classificacao_risco VARCHAR(20) DEFAULT 'medio',
        status VARCHAR(50) DEFAULT 'aberta',
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS protocolo_validacao (
        id SERIAL PRIMARY KEY,
        id_validacao VARCHAR(36) UNIQUE NOT NULL,
        tipo_intervencao VARCHAR(100) NOT NULL,
        distancia_rede DECIMAL(6, 2) NOT NULL,
        uso_epi BOOLEAN NOT NULL,
        validacao_tecnica BOOLEAN NOT NULL,
        status VARCHAR(20) NOT NULL,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);

    const { rows } = await client.query('SELECT COUNT(*) FROM users');
    if (parseInt(rows[0].count) === 0) {
      const bcrypt = await import('bcryptjs');
      const hash = await bcrypt.default.hash('Energisa2025!', 10);
      await client.query(
        `INSERT INTO users (email, password_hash, name, role) VALUES ($1, $2, $3, $4)`,
        ['admin@sigpreo.com.br', hash, 'Administrador SIGPREO', 'admin']
      );
      console.log('✅ Usuário admin criado: admin@sigpreo.com.br / Energisa2025!');
    }

    const { rows: zoneCount } = await client.query('SELECT COUNT(*) FROM risk_zones');
    if (parseInt(zoneCount[0].count) === 0) {
      await client.query(`
        INSERT INTO risk_zones (name, latitude, longitude, risk_level, description, predicted_incidents, last_maintenance) VALUES
        ('Subestação Rio Branco', -9.0238, -70.8120, 'high', 'Centro AC', 8, '2025-01-15'),
        ('Subestação Cuiabá Norte', -15.6014, -56.0979, 'critical', 'MT - pico agrícola', 15, '2024-12-20'),
        ('Subestação Campo Grande', -20.4697, -54.6201, 'high', 'MS - centro regional', 11, '2025-01-10'),
        ('Subestação Uberlândia', -18.9186, -48.2772, 'critical', 'MG - triângulo mineiro', 18, '2024-11-15'),
        ('Subestação Belém', -1.4560, -48.5039, 'critical', 'PA - Norte', 20, '2024-12-01'),
        ('Subestação João Pessoa', -7.1195, -34.8450, 'critical', 'PB - capital', 16, '2024-12-15'),
        ('Subestação Curitiba', -25.4284, -49.2733, 'critical', 'PR - Sul', 22, '2024-11-20'),
        ('Subestação Rio de Janeiro', -22.9068, -43.1729, 'critical', 'RJ - metrópole', 28, '2024-10-15'),
        ('Subestação Ribeirão Preto', -21.1695, -47.8099, 'critical', 'SP - interior', 19, '2024-12-05'),
        ('Subestação Aracaju', -10.9472, -37.0731, 'high', 'SE - capital', 11, '2025-01-16');
      `);
      console.log('✅ Zonas de risco Energisa (multi-estado) criadas');
    }

    try {
      await client.query(`ALTER TABLE municipios ADD COLUMN IF NOT EXISTS latitude DECIMAL(10,8)`);
      await client.query(`ALTER TABLE municipios ADD COLUMN IF NOT EXISTS longitude DECIMAL(11,8)`);
    } catch (_) {}

    const { rows: munCount } = await client.query('SELECT COUNT(*) FROM municipios');
    if (parseInt(munCount[0].count) === 0) {
      await client.query(`
        INSERT INTO municipios (nome, uf, codigo_ibge, latitude, longitude) VALUES
        ('Rio Branco', 'AC', '1200401', -9.0238, -70.8120),
        ('Cruzeiro do Sul', 'AC', '1200203', -7.6306, -72.6742),
        ('Cuiabá', 'MT', '5103403', -15.6014, -56.0979),
        ('Várzea Grande', 'MT', '5108402', -15.6467, -56.1322),
        ('Campo Grande', 'MS', '5002704', -20.4697, -54.6201),
        ('Dourados', 'MS', '5003702', -22.2231, -54.8124),
        ('Uberlândia', 'MG', '3170206', -18.9186, -48.2772),
        ('Juiz de Fora', 'MG', '3136702', -21.7642, -43.3502),
        ('Belém', 'PA', '1501402', -1.4560, -48.5039),
        ('Ananindeua', 'PA', '1500800', -1.3658, -48.3722),
        ('João Pessoa', 'PB', '2507507', -7.1195, -34.8450),
        ('Campina Grande', 'PB', '2504009', -7.2306, -35.8811),
        ('Patos', 'PB', '2510808', -7.0244, -37.2800),
        ('Curitiba', 'PR', '4106902', -25.4284, -49.2733),
        ('Londrina', 'PR', '4113700', -23.3045, -51.1628),
        ('Rio de Janeiro', 'RJ', '3304557', -22.9068, -43.1729),
        ('Niterói', 'RJ', '3303302', -22.8833, -43.1034),
        ('Porto Velho', 'RO', '1100205', -8.7612, -63.9039),
        ('Ji-Paraná', 'RO', '1100122', -10.8814, -61.9515),
        ('Ribeirão Preto', 'SP', '3543402', -21.1695, -47.8099),
        ('São José do Rio Preto', 'SP', '3549805', -20.8197, -49.3794),
        ('Aracaju', 'SE', '2800308', -10.9472, -37.0731),
        ('Palmas', 'TO', '1721000', -10.2491, -48.3243),
        ('Araguaína', 'TO', '1702109', -7.1924, -48.2044)
      `);
      await client.query(`
        INSERT INTO acidentes (municipio_id, tipo, descricao, data, vitimas) VALUES
        (1, 'eletrocussão', 'Acidente em rede aérea', '2025-01-15', 0),
        (3, 'incêndio', 'Curto em transformador', '2025-01-20', 0),
        (9, 'queda', 'Operador em manutenção', '2025-02-01', 1),
        (12, 'eletrocussão', 'Rede aérea', '2025-01-18', 0),
        (16, 'incêndio', 'Transformador', '2025-01-25', 0)
      `);
      await client.query(`
        INSERT INTO obras (municipio_id, tipo, descricao, data_inicio, data_fim, status) VALUES
        (1, 'ampliação', 'Subestação AC', '2025-01-01', NULL, 'em_andamento'),
        (12, 'manutenção', 'Rede Campina Grande', '2025-02-01', '2025-02-15', 'concluida'),
        (15, 'nova_instalação', 'Transformador RJ', '2025-01-15', NULL, 'em_andamento'),
        (20, 'ampliação', 'Subestação Ribeirão Preto', '2025-01-10', NULL, 'em_andamento')
      `);
      await client.query(`
        INSERT INTO ocorrencias (municipio_id, tipo, descricao, data, severidade) VALUES
        (3, 'falha_rede', 'Interrupção MT', '2025-02-01', 'alta'),
        (11, 'sobrecarga', 'Alerta transformador PB', '2025-02-05', 'media'),
        (12, 'vegetação', 'Árvore próxima rede', '2025-02-03', 'media'),
        (16, 'falha_rede', 'Interrupção zona sul RJ', '2025-02-06', 'alta')
      `);
      await client.query(`
        INSERT INTO denuncias (municipio_id, tipo, descricao, data, status) VALUES
        (11, 'gato', 'Ligação irregular', '2025-01-28', 'aberta'),
        (12, 'risco', 'Poste inclinado', '2025-02-02', 'em_analise'),
        (9, 'vegetação', 'Árvore na rede', '2025-02-04', 'aberta')
      `);
      console.log('✅ Dados Energisa (AC, MT, MS, MG, PA, PB, PR, RJ, RO, SP, SE, TO) criados');
    }

    console.log('✅ Migrations executadas com sucesso!');
  } catch (err) {
    console.error('❌ Erro na migration:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
};

migrate();
