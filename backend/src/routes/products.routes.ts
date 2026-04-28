// src/routes/products.routes.ts

import express from 'express';
import { ProductsController } from '../controllers/products.controller.js';

const router = express.Router();

// Public routes
router.get('/products', ProductsController.getProducts);
router.get('/products/:id', ProductsController.getProductById);
router.get('/products/:id/variants', ProductsController.getProductVariants);
router.get('/search', ProductsController.searchProducts);

export default router;