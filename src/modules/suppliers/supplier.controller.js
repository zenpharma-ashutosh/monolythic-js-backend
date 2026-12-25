import * as supplierService from './supplier.service.js';

function handleError(res, err) {
  const status = err.status || 500;
  return res.status(status).json({
    error: err.message || 'Internal server error',
    timestamp: new Date().toISOString(),
  });
}

export async function getAll(req, res) {
  try {
    const suppliers = await supplierService.findAll();
    return res.status(200).json(suppliers);
  } catch (err) {
    return handleError(res, err);
  }
}

export async function getById(req, res) {
  try {
    const supplier = await supplierService.findById(req.params.id);
    return res.status(200).json(supplier);
  } catch (err) {
    return handleError(res, err);
  }
}

export async function create(req, res) {
  try {
    const created = await supplierService.create(req.body || {});
    return res.status(200).json(created);
  } catch (err) {
    return handleError(res, err);
  }
}

export async function update(req, res) {
  try {
    const updated = await supplierService.update(req.params.id, req.body || {});
    return res.status(200).json(updated);
  } catch (err) {
    return handleError(res, err);
  }
}

export async function remove(req, res) {
  try {
    await supplierService.remove(req.params.id);
    return res.status(200).json({ message: 'Supplier deleted successfully' });
  } catch (err) {
    return handleError(res, err);
  }
}

export function health(req, res) {
  return res.status(200).json({ status: 'UP', service: 'supplier-service' });
}