import { pool } from '../../config/db.js';

export async function findByUsername(username) {
  const { rows } = await pool.query(
    'SELECT id, username, email, password, role, enabled, created_at FROM auth.users WHERE username = $1',
    [username]
  );
  return rows[0] || null;
}

export async function existsByUsername(username) {
  const { rows } = await pool.query(
    'SELECT 1 FROM auth.users WHERE username = $1 LIMIT 1',
    [username]
  );
  return rows.length > 0;
}

export async function existsByEmail(email) {
  const { rows } = await pool.query(
    'SELECT 1 FROM auth.users WHERE email = $1 LIMIT 1',
    [email]
  );
  return rows.length > 0;
}

export async function createUser({ username, email, passwordHash, role }) {
  const { rows } = await pool.query(
    `INSERT INTO auth.users (username, email, password, role)
     VALUES ($1, $2, $3, $4)
     RETURNING id, username, email, password, role, enabled, created_at AS "createdAt"`,
    [username, email, passwordHash, role]
  );
  return rows[0];
}