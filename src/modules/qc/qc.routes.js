import { Router } from 'express';
import * as qcController from './qc.controller.js';

const router = Router();

// Keep /health before /:id
router.get('/health', qcController.health);

// Matches gateway rewrite: /api/qc -> /api/qc/inspections
router.get('/', qcController.getAll);
router.post('/', qcController.create);

// Standard qc-service paths: /api/qc/inspections/**
router.get('/inspections', qcController.getAll);
router.get('/inspections/:id', qcController.getById);
router.post('/inspections', qcController.create);
router.put('/inspections/:id', qcController.update);
router.delete('/inspections/:id', qcController.remove);

export default router;