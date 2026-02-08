import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { query, useMockDb } from '../../db/connection.js';

export const authRouter = Router();

const DEMO_USER = {
  id: 1,
  email: 'admin@sigpreo.com.br',
  name: 'Administrador SIGPREO',
  role: 'admin'
};

authRouter.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email e senha são obrigatórios' });
    }

    let user = null;
    if (useMockDb) {
      if (email === DEMO_USER.email && password === 'Energisa2025!') {
        user = DEMO_USER;
      }
    } else {
      const { rows } = await query('SELECT * FROM users WHERE email = $1', [email]);
      user = rows[0];
      if (user && !(await bcrypt.compare(password, user.password_hash))) {
        user = null;
      }
    }

    if (!user) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET || 'sigpreo_secret',
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao autenticar' });
  }
});

authRouter.get('/me', async (req, res) => {
  const auth = req.headers.authorization;
  if (!auth?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token não fornecido' });
  }
  try {
    const token = auth.slice(7);
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'sigpreo_secret');
    if (useMockDb && decoded.userId === 1) {
      return res.json(DEMO_USER);
    }
    const { rows } = await query('SELECT id, email, name, role FROM users WHERE id = $1', [decoded.userId]);
    if (!rows[0]) return res.status(404).json({ error: 'Usuário não encontrado' });
    res.json(rows[0]);
  } catch {
    res.status(401).json({ error: 'Token inválido' });
  }
});
