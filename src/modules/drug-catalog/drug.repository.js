import { pool } from '../../config/db.js';

const SELECT_COLUMNS = `
  id,
  name,
  generic_name AS "genericName",
  category,
  dosage_form AS "dosageForm",
  strength,
  status,
  created_at AS "createdAt",
  updated_at AS "updatedAt"
`;

export async function findAll() {
  const { rows } = await pool.query(
    `SELECT ${SELECT_COLUMNS} FROM drug_catalog.drugs ORDER BY id ASC`
  );
  return rows;
}

export async function findById(id) {
  const { rows } = await pool.query(
    `SELECT ${SELECT_COLUMNS} FROM drug_catalog.drugs WHERE id = $1`,
    [id]
  );
  return rows[0] || null;
}

export async function create({ name, genericName, category, dosageForm, strength, status }) {
  const { rows } = await pool.query(
    `INSERT INTO drug_catalog.drugs (name, generic_name, category, dosage_form, strength, status)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING ${SELECT_COLUMNS}`,
    [name ?? null, genericName ?? null, category ?? null, dosageForm ?? null, strength ?? null, status || 'ACTIVE']
  );
  return rows[0];
}

export async function updateStatus(id, status) {
  const { rows } = await pool.query(
    `UPDATE drug_catalog.drugs
     SET status = $1, updated_at = NOW()
     WHERE id = $2
     RETURNING ${SELECT_COLUMNS}`,
    [status, id]
  );
  return rows[0] || null;
}

export async function remove(id) {
  await pool.query('DELETE FROM drug_catalog.drugs WHERE id = $1', [id]);
}

export async function findAllActive() {
  const { rows } = await pool.query(
    `SELECT ${SELECT_COLUMNS}
     FROM drug_catalog.drugs
     WHERE status = 'ACTIVE'
     ORDER BY created_at DESC`
  );
  return rows;
}