import * as inventoryRepo from './inventory.repository.js';

const VALID_ITEM_TYPES = new Set(['FINISHED_GOOD', 'RAW_MATERIAL']);
const VALID_STATUSES = new Set(['ACTIVE', 'INACTIVE']);

export async function findAll() {
  return inventoryRepo.findAll();
}

export async function findById(id) {
  const item = await inventoryRepo.findById(id);
  if (!item) {
    const err = new Error(`Inventory item not found with id: ${id}`);
    err.status = 404;
    throw err;
  }
  return item;
}

export async function create(payload) {
  if (!payload.itemCode || !payload.itemName) {
    const err = new Error('itemCode and itemName are required');
    err.status = 400;
    throw err;
  }
  if (!VALID_ITEM_TYPES.has(payload.itemType)) {
    const err = new Error(`Invalid itemType: ${payload.itemType}`);
    err.status = 400;
    throw err;
  }
  const status = payload.status || 'ACTIVE';
  if (!VALID_STATUSES.has(status)) {
    const err = new Error(`Invalid status: ${status}`);
    err.status = 400;
    throw err;
  }
  try {
    return await inventoryRepo.create({ ...payload, status });
  } catch (err) {
    if (err.code === '23505') {
      const conflictErr = new Error(`Inventory item with code ${payload.itemCode} already exists`);
      conflictErr.status = 400;
      throw conflictErr;
    }
    throw err;
  }
}

export async function update(id, payload) {
  await findById(id); // Ensures 404 if item doesn't exist
  if (!VALID_ITEM_TYPES.has(payload.itemType)) {
    const err = new Error(`Invalid itemType: ${payload.itemType}`);
    err.status = 400;
    throw err;
  }
  if (!payload.status || !VALID_STATUSES.has(payload.status)) {
    const err = new Error(`Invalid status: ${payload.status}`);
    err.status = 400;
    throw err;
  }
  return inventoryRepo.update(id, payload);
}

export async function remove(id) {
  await inventoryRepo.remove(id);
}

export async function findActive() {
  return inventoryRepo.findAllActive();
}