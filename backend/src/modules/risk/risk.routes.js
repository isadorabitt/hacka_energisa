import { Router } from 'express';
import { query, useMockDb } from '../../db/connection.js';
import { mockZones } from '../../db/mockData.js';

export const riskRouter = Router();

riskRouter.get('/zones', async (_, res) => {
  try {
    if (useMockDb) {
      return res.json(mockZones);
    }
    const { rows } = await query(`
      SELECT id, name, latitude, longitude, risk_level, description, predicted_incidents, last_maintenance, created_at
      FROM risk_zones ORDER BY created_at DESC
    `);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar zonas' });
  }
});

riskRouter.get('/incidents', async (req, res) => {
  try {
    if (useMockDb) {
      return res.json([]);
    }
    const { status } = req.query;
    let sql = 'SELECT * FROM incidents ORDER BY created_at DESC';
    const params = [];
    if (status) {
      sql = 'SELECT * FROM incidents WHERE status = $1 ORDER BY created_at DESC';
      params.push(status);
    }
    const { rows } = await query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar incidentes' });
  }
});

riskRouter.post('/zones', async (req, res) => {
  try {
    if (useMockDb) {
      return res.status(501).json({ error: 'Modo demo: use PostgreSQL para criar zonas' });
    }
    const { name, latitude, longitude, risk_level, description } = req.body;
    const { rows } = await query(
      `INSERT INTO risk_zones (name, latitude, longitude, risk_level, description, predicted_incidents)
       VALUES ($1, $2, $3, $4, $5, 0) RETURNING *`,
      [name, latitude, longitude, risk_level || 'medium', description || '']
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar zona' });
  }
});
