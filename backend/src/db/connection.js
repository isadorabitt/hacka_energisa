import pg from 'pg';

const useMock = !process.env.DATABASE_URL;
let pool = null;

if (!useMock) {
  pool = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
  });
}

export const useMockDb = useMock;
export { pool };

export async function query(text, params = []) {
  if (pool) {
    const client = await pool.connect();
    try {
      return await client.query(text, params);
    } finally {
      client.release();
    }
  }
  return { rows: [] };
}
