import { Router } from 'express';
import * as supplierController from './supplier.controller.js';

const router = Router();

// Keep /health before /:id so Express doesn't treat "health" as an ID
router.get('/health', supplierController.health);

router.get('/', supplierController.getAll);
router.get('/:id', supplierController.getById);
router.post('/', supplierController.create);
router.put('/:id', supplierController.update);
router.delete('/:id', supplierController.remove);

export default router;