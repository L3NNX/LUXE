// src/routes/admin.routes.ts

import express from 'express';
import { AdminController } from '../controllers/admin.controller.js';
import { requireAdmin } from '../middleware/auth.middleware.js';

const router = express.Router();

// ── Public ────────────────────────────────────────────────────────────────────
router.post('/admin/login', AdminController.login);

// ── Protected (JWT required) ──────────────────────────────────────────────────
router.use(requireAdmin);

// Dashboard
router.get('/admin/dashboard', AdminController.getDashboard);

// Orders
router.get('/admin/orders', AdminController.getOrders);
router.patch('/admin/orders/:id', AdminController.updateOrderStatus);

// Products
router.get('/admin/products', AdminController.getProducts);
router.post('/admin/products', AdminController.createProduct);
router.patch('/admin/products/:id', AdminController.updateProduct);
router.delete('/admin/products/:id', AdminController.deleteProduct);

// Inventory
router.patch('/admin/variants/:id', AdminController.updateVariantStock);

export default router;