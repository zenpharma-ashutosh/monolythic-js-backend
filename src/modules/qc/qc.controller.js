import * as qcService from './qc.service.js';

function handleError(res, err) {
  const status = err.status || 500;
  return res.status(status).json({
    error: err.message || 'Internal server error',
    timestamp: new Date().toISOString(),
  });
}

export async function getAll(req, res) {
  try {
    const inspections = await qcService.findAll({
      result: req.query.result,
      batchNumber: req.query.batchNumber,
    });
    return res.status(200).json(inspections);
  } catch (err) {
    return handleError(res, err);
  }
}

export async function getById(req, res) {
  try {
    const inspection = await qcService.findById(req.params.id);
    return res.status(200).json(inspection);
  } catch (err) {
    return handleError(res, err);
  }
}

export async function create(req, res) {
  try {
    const created = await qcService.create(req.body || {});
    return res.status(201).json(created);
  } catch (err) {
    return handleError(res, err);
  }
}

export async function update(req, res) {
  try {
    const updated = await qcService.update(req.params.id, req.body || {});
    return res.status(200).json(updated);
  } catch (err) {
    return handleError(res, err);
  }
}

export async function remove(req, res) {
  try {
    await qcService.remove(req.params.id);
    return res.status(200).json({ message: 'Inspection deleted successfully' });
  } catch (err) {
    return handleError(res, err);
  }
}

export function health(req, res) {
  return res.status(200).json({ status: 'UP', service: 'qc-service' });
}