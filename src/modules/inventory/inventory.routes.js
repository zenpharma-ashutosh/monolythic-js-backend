import { Router } from 'express';
import * as inventoryController from './inventory.controller.js';

const router = Router();

// Keep /health before /:id so Express doesn't treat "health" as an ID
router.get('/health', inventoryController.health);

router.get('/', inventoryController.getAll);
router.get('/:id', inventoryController.getById);
router.post('/', inventoryController.create);
router.put('/:id', inventoryController.update);
router.delete('/:id', inventoryController.remove);

export default router;