import { pool } from '../../config/db.js';

const SELECT_COLUMNS = `
  id,
  batch_number AS "batchNumber",
  product_name AS "productName",
  quantity,
  scheduled_date AS "scheduledDate",
  assigned_line AS "assignedLine",
  status,
  created_at AS "createdAt",
  updated_at AS "updatedAt"
`;

export async function findAll() {
  const { rows } = await pool.query(
    `SELECT ${SELECT_COLUMNS} FROM manufacturing.batches ORDER BY id ASC`
  );
  return rows;
}

export async function findById(id) {
  const { rows } = await pool.query(
    `SELECT ${SELECT_COLUMNS} FROM manufacturing.batches WHERE id = $1`,
    [id]
  );
  return rows[0] || null;
}

export async function findByStatus(status) {
  const { rows } = await pool.query(
    `SELECT ${SELECT_COLUMNS} FROM manufacturing.batches WHERE status = $1 ORDER BY id ASC`,
    [status]
  );
  return rows;
}

export async function findByAssignedLine(assignedLine) {
  const { rows } = await pool.query(
    `SELECT ${SELECT_COLUMNS} FROM manufacturing.batches WHERE assigned_line = $1 ORDER BY id ASC`,
    [assignedLine]
  );
  return rows;
}

export async function findAllActive() {
  const { rows } = await pool.query(
    `SELECT ${SELECT_COLUMNS}
     FROM manufacturing.batches
     WHERE status != 'CANCELLED'
     ORDER BY scheduled_date ASC`
  );
  return rows;
}

export async function create({
  batchNumber,
  productName,
  quantity,
  scheduledDate,
  assignedLine,
  status,
}) {
  const { rows } = await pool.query(
    `INSERT INTO manufacturing.batches
       (batch_number, product_name, quantity, scheduled_date, assigned_line, status)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING ${SELECT_COLUMNS}`,
    [
      batchNumber,
      productName,
      quantity ?? null,
      scheduledDate ?? null,
      assignedLine ?? null,
      status || 'SCHEDULED',
    ]
  );
  return rows[0];
}

export async function update(id, { productName, quantity, scheduledDate, assignedLine, status }) {
  const { rows } = await pool.query(
    `UPDATE manufacturing.batches
     SET product_name = $1,
         quantity = $2,
         scheduled_date = $3,
         assigned_line = $4,
         status = $5,
         updated_at = NOW()
     WHERE id = $6
     RETURNING ${SELECT_COLUMNS}`,
    [productName, quantity ?? null, scheduledDate ?? null, assignedLine ?? null, status, id]
  );
  return rows[0] || null;
}

export async function remove(id) {
  await pool.query('DELETE FROM manufacturing.batches WHERE id = $1', [id]);
}