import { pool } from '../../config/db.js';

const SELECT_COLUMNS = `
  id,
  batch_number AS "batchNumber",
  product_name AS "productName",
  inspection_type AS "inspectionType",
  result,
  inspector_name AS "inspectorName",
  notes,
  inspected_at AS "inspectedAt",
  updated_at AS "updatedAt"
`;

export async function findAll() {
  const { rows } = await pool.query(
    `SELECT ${SELECT_COLUMNS} FROM qc.inspections ORDER BY id ASC`
  );
  return rows;
}

export async function findById(id) {
  const { rows } = await pool.query(
    `SELECT ${SELECT_COLUMNS} FROM qc.inspections WHERE id = $1`,
    [id]
  );
  return rows[0] || null;
}

export async function findByResult(result) {
  const { rows } = await pool.query(
    `SELECT ${SELECT_COLUMNS} FROM qc.inspections WHERE result = $1 ORDER BY id ASC`,
    [result]
  );
  return rows;
}

export async function findByBatchNumber(batchNumber) {
  const { rows } = await pool.query(
    `SELECT ${SELECT_COLUMNS} FROM qc.inspections WHERE batch_number = $1 ORDER BY id ASC`,
    [batchNumber]
  );
  return rows;
}

export async function create({
  batchNumber,
  productName,
  inspectionType,
  result,
  inspectorName,
  notes,
}) {
  const { rows } = await pool.query(
    `INSERT INTO qc.inspections
       (batch_number, product_name, inspection_type, result, inspector_name, notes)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING ${SELECT_COLUMNS}`,
    [
      batchNumber,
      productName,
      inspectionType,
      result || 'PENDING',
      inspectorName,
      notes ?? null,
    ]
  );
  return rows[0];
}

export async function update(id, { productName, inspectionType, result, inspectorName, notes }) {
  const { rows } = await pool.query(
    `UPDATE qc.inspections
     SET product_name = $1,
         inspection_type = $2,
         result = $3,
         inspector_name = $4,
         notes = $5,
         updated_at = NOW()
     WHERE id = $6
     RETURNING ${SELECT_COLUMNS}`,
    [productName, inspectionType, result, inspectorName, notes ?? null, id]
  );
  return rows[0] || null;
}

export async function remove(id) {
  await pool.query('DELETE FROM qc.inspections WHERE id = $1', [id]);
}