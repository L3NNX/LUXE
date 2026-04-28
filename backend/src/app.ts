// src/app.ts

import express from 'express';
import cors from 'cors';
import { ErrorHandler } from './middleware/errorHandler.middleware.js';
import productsRoutes from './routes/products.routes.js';

const app = express();

// ============ MIDDLEWARE ============

app.use(cors());
app.use(express.json());

// ============ ROUTES ============

app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'LUXE Backend Running',
    timestamp: new Date().toISOString(),
  });
});

// Products API
app.use('/api', productsRoutes);

// ============ ERROR HANDLING ============

app.use(ErrorHandler.handle.bind(ErrorHandler));

export default app;