import * as supplierRepo from './supplier.repository.js';

const VALID_STATUSES = new Set(['ACTIVE', 'INACTIVE']);

export async function findAll() {
  return supplierRepo.findAll();
}

export async function findById(id) {
  const supplier = await supplierRepo.findById(id);
  if (!supplier) {
    const err = new Error(`Supplier not found with id: ${id}`);
    err.status = 404;
    throw err;
  }
  return supplier;
}

export async function findActive() {
  return supplierRepo.findAllActive();
}

export async function create(payload) {
  if (!payload.supplierCode || !payload.companyName) {
    const err = new Error('supplierCode and companyName are required');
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
    return await supplierRepo.create({ ...payload, status });
  } catch (err) {
    if (err.code === '23505') {
      const conflictErr = new Error('Supplier with this supplierCode or email already exists');
      conflictErr.status = 400;
      throw conflictErr;
    }
    throw err;
  }
}

export async function update(id, payload) {
  await findById(id); // Ensures 404 if supplier doesn't exist
  if (!payload.companyName) {
    const err = new Error('companyName is required');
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
    return await supplierRepo.update(id, { ...payload, status });
  } catch (err) {
    if (err.code === '23505') {
      const conflictErr = new Error('Supplier with this email already exists');
      conflictErr.status = 400;
      throw conflictErr;
    }
    throw err;
  }
}

export async function remove(id) {
  await supplierRepo.remove(id);
}