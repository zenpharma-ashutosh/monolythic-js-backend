import * as drugService from './drug.service.js';

function handleError(res, err) {
  const status = err.status || 500;
  return res.status(status).json({
    error: err.message || 'Internal server error',
    timestamp: new Date().toISOString(),
  });
}

export async function getAll(req, res) {
  try {
    const drugs = await drugService.findAll();
    return res.status(200).json(drugs);
  } catch (err) {
    return handleError(res, err);
  }
}

export async function getById(req, res) {
  try {
    const drug = await drugService.findById(req.params.drugId);
    return res.status(200).json(drug);
  } catch (err) {
    return handleError(res, err);
  }
}

export async function create(req, res) {
  try {
    const created = await drugService.create(req.body || {});
    return res.status(200).json(created);
  } catch (err) {
    return handleError(res, err);
  }
}

export async function update(req, res) {
  try {
    const updated = await drugService.update(req.params.drugId, req.body || {});
    return res.status(200).json(updated);
  } catch (err) {
    return handleError(res, err);
  }
}

export async function remove(req, res) {
  try {
    await drugService.remove(req.params.drugId);
    return res.status(200).json({ message: 'Drug deleted successfully' });
  } catch (err) {
    return handleError(res, err);
  }
}

export function health(req, res) {
  return res.status(200).json({ status: 'UP', service: 'drug-catalog-service' });
}