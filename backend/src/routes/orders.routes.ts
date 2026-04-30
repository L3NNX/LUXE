// src/routes/orders.routes.ts

import express from 'express';
import { OrdersController } from '../controllers/orders.controller.js';

const router = express.Router();

// Public routes
router.post('/orders', OrdersController.createOrder);
router.get('/orders/:orderCode', OrdersController.getOrderByCode);

export default router;