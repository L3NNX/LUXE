// src/app.ts

import express from 'express';
import cors from 'cors';
import { ErrorHandler } from './middleware/errorHandler.middleware.js';
import { publicLimiter, orderLimiter, adminLoginLimiter } from './middleware/rateLimit.middleware.js';
import productsRoutes from './routes/products.routes.js';
import ordersRoutes from './routes/orders.routes.js';
import paymentsRoutes from './routes/payments.routes.js';
import adminRoutes from './routes/admin.routes.js';

const app = express();

// ── Trust proxy (required on Render — fixes rate limit X-Forwarded-For error) ─
app.set('trust proxy', 1);

// ── Core Middleware ────────────────────────────────────────────────────────────

app.use(cors({
  origin: process.env['FRONTEND_URL'] ?? 'http://localhost:5173',
}));
app.use(express.json());

// ── Health Check ──────────────────────────────────────────────────────────────

app.get('/health', (_req, res) => {
  res.json({
    status: 'OK',
    message: 'LUXE Backend Running',
    timestamp: new Date().toISOString(),
  });
});

// ── Rate Limiters ─────────────────────────────────────────────────────────────

app.use('/api/products', publicLimiter);
app.use('/api/search', publicLimiter);
app.use('/api/orders', publicLimiter);
app.use('/api/payments', publicLimiter);
app.post('/api/orders', orderLimiter);
app.post('/api/payments/create-order', orderLimiter);
app.post('/api/admin/login', adminLoginLimiter);

// ── Routes ────────────────────────────────────────────────────────────────────

app.use('/api', productsRoutes);
app.use('/api', ordersRoutes);
app.use('/api', paymentsRoutes);
app.use('/api', adminRoutes);

// ── Error Handler (must be last) ──────────────────────────────────────────────

app.use(ErrorHandler.handle.bind(ErrorHandler));

export default app;
