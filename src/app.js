// src/app.js
import express from 'express';
import cors from 'cors';
import { loggingMiddleware } from './middlewares/logging.middleware.js';
import { authMiddleware } from './middlewares/auth.middleware.js';
import mockRoutes from './modules/mock/mock.routes.js';
import authRoutes from './modules/auth/auth.routes.js';
import drugCatalogRoutes from './modules/drug-catalog/drug.routes.js';
import inventoryRoutes from './modules/inventory/inventory.routes.js';
import manufacturingRoutes from './modules/manufacturing/manufacturing.routes.js';
import notificationRoutes from './modules/notifications/notification.routes.js';
import qcRoutes from './modules/qc/qc.routes.js';
import supplierRoutes from './modules/suppliers/supplier.routes.js';

const app = express();

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: '*',
}));
app.use(express.json());
app.use(loggingMiddleware);

// Health check (replaces Spring Actuator /actuator/health)
app.get('/actuator/health', (req, res) => res.json({ status: 'UP' }));

// Gateway Mock Routes
app.use('/api', mockRoutes);

// 
app.use('/api/auth', authRoutes);
app.use('/api/drugs', authMiddleware, drugCatalogRoutes);
app.use('/api/inventory', authMiddleware, inventoryRoutes);
app.use('/api/manufacturing', authMiddleware, manufacturingRoutes);
app.use('/api/notifications', authMiddleware, notificationRoutes);
app.use('/api/qc', authMiddleware, qcRoutes);
app.use('/api/suppliers', authMiddleware, supplierRoutes);

export default app;