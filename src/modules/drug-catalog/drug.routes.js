import { Router } from 'express';
import * as drugController from './drug.controller.js';

const router = Router();

// Keep /health before /:drugId so Express doesn't treat "health" as an ID
router.get('/health', drugController.health);

router.get('/', drugController.getAll);
router.get('/:drugId', drugController.getById);
router.post('/', drugController.create);
router.put('/:drugId', drugController.update);
router.delete('/:drugId', drugController.remove);

export default router;