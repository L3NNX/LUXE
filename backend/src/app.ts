// src/app.ts

import express from 'express';
import cors from 'cors';
import { ErrorHandler } from './middleware/errorHandler.middleware.js';
import productsRoutes from './routes/products.routes.js';
import ordersRoutes from './routes/orders.routes.js';
import adminRoutes from './routes/admin.routes.js';

const app = express();

// ── Middleware ────────────────────────────────────────────────────────────────

app.use(cors());
app.use(express.json());

// ── Routes ────────────────────────────────────────────────────────────────────

app.get('/health', (_req, res) => {
  res.json({
    status: 'OK',
    message: 'LUXE Backend Running',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api', productsRoutes);
app.use('/api', ordersRoutes);
app.use('/api', adminRoutes);

// ── Error Handler (must be last) ──────────────────────────────────────────────

app.use(ErrorHandler.handle.bind(ErrorHandler));

export default app;