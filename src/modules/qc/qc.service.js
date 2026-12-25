import * as qcRepo from './qc.repository.js';

const VALID_RESULTS = new Set(['PASS', 'FAIL', 'PENDING']);

function validateRequiredFields(payload) {
  const required = ['batchNumber', 'productName', 'inspectionType', 'inspectorName'];
  for (const field of required) {
    if (!payload[field] || typeof payload[field] !== 'string' || !payload[field].trim()) {
      const err = new Error(`${field}: must not be blank`);
      err.status = 400;
      throw err;
    }
  }
}

export async function findAll({ result, batchNumber } = {}) {
  if (result) {
    const normalized = result.toUpperCase();
    if (!VALID_RESULTS.has(normalized)) {
      const err = new Error(`Invalid result: ${result}`);
      err.status = 400;
      throw err;
    }
    return qcRepo.findByResult(normalized);
  }
  if (batchNumber) {
    return qcRepo.findByBatchNumber(batchNumber);
  }
  return qcRepo.findAll();
}

export async function findById(id) {
  const inspection = await qcRepo.findById(id);
  if (!inspection) {
    const err = new Error(`Inspection not found with id: ${id}`);
    err.status = 404;
    throw err;
  }
  return inspection;
}

export async function create(payload) {
  validateRequiredFields(payload);
  const result = payload.result ? payload.result.toUpperCase() : 'PENDING';
  if (!VALID_RESULTS.has(result)) {
    const err = new Error(`Invalid result: ${payload.result}`);
    err.status = 400;
    throw err;
  }
  return qcRepo.create({
    batchNumber: payload.batchNumber.trim(),
    productName: payload.productName.trim(),
    inspectionType: payload.inspectionType.trim(),
    result,
    inspectorName: payload.inspectorName.trim(),
    notes: payload.notes,
  });
}

export async function update(id, payload) {
  await findById(id); // Ensures 404 if inspection doesn't exist
  validateRequiredFields(payload);
  const result = payload.result ? payload.result.toUpperCase() : 'PENDING';
  if (!VALID_RESULTS.has(result)) {
    const err = new Error(`Invalid result: ${payload.result}`);
    err.status = 400;
    throw err;
  }
  return qcRepo.update(id, {
    productName: payload.productName.trim(),
    inspectionType: payload.inspectionType.trim(),
    result,
    inspectorName: payload.inspectorName.trim(),
    notes: payload.notes,
  });
}

export async function remove(id) {
  await qcRepo.remove(id);
}