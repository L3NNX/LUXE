// src/app.ts

import express from 'express';
import cors from 'cors';
import { ErrorHandler } from './middleware/errorHandler.middleware.js';
import { publicLimiter, orderLimiter, adminLoginLimiter } from './middleware/rateLimit.middleware.js';
import productsRoutes from './routes/products.routes.js';
import ordersRoutes from './routes/orders.routes.js';
import adminRoutes from './routes/admin.routes.js';

const app = express();

// ── Core Middleware ───────────────────────────────────────────────────────────

app.use(cors({ origin: 'https://your-luxe-frontend.vercel.app' }))
app.use(express.json());

// ── Health Check (no rate limit) ──────────────────────────────────────────────

app.get('/health', (_req, res) => {
  res.json({
    status: 'OK',
    message: 'LUXE Backend Running',
    timestamp: new Date().toISOString(),
  });
});

// ── Public Routes (rate limited) ──────────────────────────────────────────────

app.use('/api/products', publicLimiter);
app.use('/api/search', publicLimiter);
app.use('/api/orders', publicLimiter);          // GET tracking
app.post('/api/orders', orderLimiter);          // POST create order (stricter)
app.post('/api/admin/login', adminLoginLimiter); // brute force protection

// ── Route Handlers ────────────────────────────────────────────────────────────

app.use('/api', productsRoutes);
app.use('/api', ordersRoutes);
app.use('/api', adminRoutes);

// ── Error Handler (must be last) ──────────────────────────────────────────────

app.use(ErrorHandler.handle.bind(ErrorHandler));

export default app;