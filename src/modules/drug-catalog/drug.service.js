import * as drugRepo from './drug.repository.js';

const VALID_STATUSES = new Set(['ACTIVE', 'INACTIVE', 'PENDING', 'COMPLETED', 'CANCELLED']);

export async function findAll() {
  return drugRepo.findAll();
}

export async function findById(id) {
  const drug = await drugRepo.findById(id);
  if (!drug) {
    const err = new Error(`Drug not found with id: ${id}`);
    err.status = 404;
    throw err;
  }
  return drug;
}

export async function create(payload) {
  const status = payload.status || 'ACTIVE';
  if (!VALID_STATUSES.has(status)) {
    const err = new Error(`Invalid status: ${status}`);
    err.status = 400;
    throw err;
  }
  return drugRepo.create({ ...payload, status });
}

export async function update(id, payload) {
  await findById(id); // Ensures 404 if drug doesn't exist
  const status = payload.status;
  if (!status || !VALID_STATUSES.has(status)) {
    const err = new Error(`Invalid status: ${status}`);
    err.status = 400;
    throw err;
  }
  return drugRepo.updateStatus(id, status);
}

export async function remove(id) {
  await drugRepo.remove(id);
}

export async function findActive() {
  return drugRepo.findAllActive();
}