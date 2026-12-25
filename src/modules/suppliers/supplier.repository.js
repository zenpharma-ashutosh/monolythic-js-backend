import { pool } from '../../config/db.js';

const SELECT_COLUMNS = `
  id,
  supplier_code AS "supplierCode",
  company_name AS "companyName",
  contact_person AS "contactPerson",
  email,
  phone,
  status,
  created_at AS "createdAt",
  updated_at AS "updatedAt"
`;

export async function findAll() {
  const { rows } = await pool.query(
    `SELECT ${SELECT_COLUMNS} FROM procurement.suppliers ORDER BY id ASC`
  );
  return rows;
}

export async function findById(id) {
  const { rows } = await pool.query(
    `SELECT ${SELECT_COLUMNS} FROM procurement.suppliers WHERE id = $1`,
    [id]
  );
  return rows[0] || null;
}

export async function findByStatus(status) {
  const { rows } = await pool.query(
    `SELECT ${SELECT_COLUMNS} FROM procurement.suppliers WHERE status = $1 ORDER BY id ASC`,
    [status]
  );
  return rows;
}

export async function findAllActive() {
  const { rows } = await pool.query(
    `SELECT ${SELECT_COLUMNS}
     FROM procurement.suppliers
     WHERE status = 'ACTIVE'
     ORDER BY company_name ASC`
  );
  return rows;
}

export async function create({ supplierCode, companyName, contactPerson, email, phone, status }) {
  const { rows } = await pool.query(
    `INSERT INTO procurement.suppliers
       (supplier_code, company_name, contact_person, email, phone, status)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING ${SELECT_COLUMNS}`,
    [
      supplierCode,
      companyName,
      contactPerson ?? null,
      email ?? null,
      phone ?? null,
      status || 'ACTIVE',
    ]
  );
  return rows[0];
}

export async function update(id, { companyName, contactPerson, email, phone, status }) {
  const { rows } = await pool.query(
    `UPDATE procurement.suppliers
     SET company_name = $1,
         contact_person = $2,
         email = $3,
         phone = $4,
         status = $5,
         updated_at = NOW()
     WHERE id = $6
     RETURNING ${SELECT_COLUMNS}`,
    [companyName, contactPerson ?? null, email ?? null, phone ?? null, status, id]
  );
  return rows[0] || null;
}

export async function remove(id) {
  await pool.query('DELETE FROM procurement.suppliers WHERE id = $1', [id]);
}