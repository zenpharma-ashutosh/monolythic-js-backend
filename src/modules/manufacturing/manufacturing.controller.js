import * as manufacturingService from './manufacturing.service.js';

function handleError(res, err) {
  const status = err.status || 500;
  return res.status(status).json({
    error: err.message || 'Internal server error',
    timestamp: new Date().toISOString(),
  });
}

export async function getAll(req, res) {
  try {
    const batches = await manufacturingService.findAll();
    return res.status(200).json(batches);
  } catch (err) {
    return handleError(res, err);
  }
}

export async function getById(req, res) {
  try {
    const batch = await manufacturingService.findById(req.params.id);
    return res.status(200).json(batch);
  } catch (err) {
    return handleError(res, err);
  }
}

export async function create(req, res) {
  try {
    const created = await manufacturingService.create(req.body || {});
    return res.status(200).json(created);
  } catch (err) {
    return handleError(res, err);
  }
}

export async function update(req, res) {
  try {
    const updated = await manufacturingService.update(req.params.id, req.body || {});
    return res.status(200).json(updated);
  } catch (err) {
    return handleError(res, err);
  }
}

export async function remove(req, res) {
  try {
    await manufacturingService.remove(req.params.id);
    return res.status(200).json({ message: 'Batch deleted successfully' });
  } catch (err) {
    return handleError(res, err);
  }
}

export function health(req, res) {
  return res.status(200).json({ status: 'UP', service: 'manufacturing-service' });
}