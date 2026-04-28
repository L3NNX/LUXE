// src/middleware/errorHandler.middleware.ts

import type { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../utils/response.util.js';

export class ErrorHandler {
  static handle(err: any, req: Request, res: Response, next: NextFunction) {
    console.error('Error:', err);

    // Prisma validation errors
    if (err.code === 'P2002') {
      return ApiResponse.conflict(res, 'Record already exists');
    }

    if (err.code === 'P2025') {
      return ApiResponse.notFound(res, 'Record not found');
    }

    // Default error
    return ApiResponse.serverError(res, err.message || 'Internal server error');
  }

  static asyncHandler(fn: any) {
    return (req: Request, res: Response, next: NextFunction) => {
      Promise.resolve(fn(req, res, next)).catch(next);
    };
  }
}