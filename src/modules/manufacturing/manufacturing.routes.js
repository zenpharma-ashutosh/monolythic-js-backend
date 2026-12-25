import { Router } from 'express';
import * as manufacturingController from './manufacturing.controller.js';

const router = Router();

// Keep /health before /:id so Express doesn't treat "health" as an ID
router.get('/health', manufacturingController.health);

router.get('/', manufacturingController.getAll);
router.get('/:id', manufacturingController.getById);
router.post('/', manufacturingController.create);
router.put('/:id', manufacturingController.update);
router.delete('/:id', manufacturingController.remove);

export default router;