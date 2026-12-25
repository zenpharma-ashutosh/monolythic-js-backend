import * as manufacturingRepo from './manufacturing.repository.js';

const VALID_STATUSES = new Set(['SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']);

export async function findAll() {
  return manufacturingRepo.findAll();
}

export async function findById(id) {
  const batch = await manufacturingRepo.findById(id);
  if (!batch) {
    const err = new Error(`Batch not found with id: ${id}`);
    err.status = 404;
    throw err;
  }
  return batch;
}

export async function create(payload) {
  if (!payload.batchNumber || !payload.productName) {
    const err = new Error('batchNumber and productName are required');
    err.status = 400;
    throw err;
  }

  const status = payload.status || 'SCHEDULED';
  if (!VALID_STATUSES.has(status)) {
    const err = new Error(`Invalid status: ${status}`);
    err.status = 400;
    throw err;
  }

  try {
    return await manufacturingRepo.create({ ...payload, status });
  } catch (err) {
    if (err.code === '23505') {
      const conflictErr = new Error(`Batch with number ${payload.batchNumber} already exists`);
      conflictErr.status = 400;
      throw conflictErr;
    }
    throw err;
  }
}

export async function update(id, payload) {
  await findById(id); // Ensures 404 if batch doesn't exist

  if (!payload.productName) {
    const err = new Error('productName is required');
    err.status = 400;
    throw err;
  }

  const status = payload.status || 'SCHEDULED';
  if (!VALID_STATUSES.has(status)) {
    const err = new Error(`Invalid status: ${status}`);
    err.status = 400;
    throw err;
  }

  return manufacturingRepo.update(id, { ...payload, status });
}

export async function remove(id) {
  await manufacturingRepo.remove(id);
}

export async function findActive() {
  return manufacturingRepo.findAllActive();
}