import * as inventoryService from './inventory.service.js';

function handleError(res, err) {
  const status = err.status || 500;
  return res.status(status).json({
    error: err.message || 'Internal server error',
    timestamp: new Date().toISOString(),
  });
}

export async function getAll(req, res) {
  try {
    const items = await inventoryService.findAll();
    return res.status(200).json(items);
  } catch (err) {
    return handleError(res, err);
  }
}

export async function getById(req, res) {
  try {
    const item = await inventoryService.findById(req.params.id);
    return res.status(200).json(item);
  } catch (err) {
    return handleError(res, err);
  }
}

export async function create(req, res) {
  try {
    const created = await inventoryService.create(req.body || {});
    return res.status(200).json(created);
  } catch (err) {
    return handleError(res, err);
  }
}

export async function update(req, res) {
  try {
    const updated = await inventoryService.update(req.params.id, req.body || {});
    return res.status(200).json(updated);
  } catch (err) {
    return handleError(res, err);
  }
}

export async function remove(req, res) {
  try {
    await inventoryService.remove(req.params.id);
    return res.status(200).json({ message: 'Inventory item deleted successfully' });
  } catch (err) {
    return handleError(res, err);
  }
}

export function health(req, res) {
  return res.status(200).json({ status: 'UP', service: 'inventory-service' });
}