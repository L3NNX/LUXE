// src/routes/payments.routes.ts

import express from 'express';
import { PaymentsController } from '../controllers/payments.controller.js';

const router = express.Router();

router.post('/payments/create-order', PaymentsController.createOrder);
router.post('/payments/verify', PaymentsController.verifyPayment);
router.post('/payments/fail', PaymentsController.failPayment);

export default router;
