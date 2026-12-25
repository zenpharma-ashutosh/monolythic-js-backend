import { pool } from '../../config/db.js';

const SELECT_COLUMNS = `
  id,
  item_code AS "itemCode",
  item_name AS "itemName",
  item_type AS "itemType",
  quantity,
  unit_of_measure AS "unitOfMeasure",
  status,
  created_at AS "createdAt",
  updated_at AS "updatedAt"
`;

export async function findAll() {
  const { rows } = await pool.query(
    `SELECT ${SELECT_COLUMNS} FROM inventory.inventory_items ORDER BY id ASC`
  );
  return rows;
}

export async function findById(id) {
  const { rows } = await pool.query(
    `SELECT ${SELECT_COLUMNS} FROM inventory.inventory_items WHERE id = $1`,
    [id]
  );
  return rows[0] || null;
}

export async function create({ itemCode, itemName, itemType, quantity, unitOfMeasure, status }) {
  const { rows } = await pool.query(
    `INSERT INTO inventory.inventory_items (item_code, item_name, item_type, quantity, unit_of_measure, status)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING ${SELECT_COLUMNS}`,
    [itemCode, itemName, itemType, quantity ?? 0, unitOfMeasure ?? null, status || 'ACTIVE']
  );
  return rows[0];
}

export async function update(id, { itemName, itemType, quantity, unitOfMeasure, status }) {
  const { rows } = await pool.query(
    `UPDATE inventory.inventory_items
     SET item_name = $1,
         item_type = $2,
         quantity = $3,
         unit_of_measure = $4,
         status = $5,
         updated_at = NOW()
     WHERE id = $6
     RETURNING ${SELECT_COLUMNS}`,
    [itemName, itemType, quantity ?? 0, unitOfMeasure ?? null, status, id]
  );
  return rows[0] || null;
}

export async function remove(id) {
  await pool.query('DELETE FROM inventory.inventory_items WHERE id = $1', [id]);
}

export async function findAllActive() {
  const { rows } = await pool.query(
    `SELECT ${SELECT_COLUMNS}
     FROM inventory.inventory_items
     WHERE status = 'ACTIVE'
     ORDER BY created_at DESC`
  );
  return rows;
}