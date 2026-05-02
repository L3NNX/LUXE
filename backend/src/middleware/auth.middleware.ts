// src/middleware/auth.middleware.ts

import type { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt.util.js';
import { ApiResponse } from '../utils/response.util.js';

// Extend Express Request to carry admin info
export interface AuthRequest extends Request {
  adminId?: string;
  adminEmail?: string;
}

export function requireAdmin(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return ApiResponse.unauthorized(res, 'No token provided');
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      return ApiResponse.unauthorized(res, 'No token provided');
    }

    const payload = verifyToken(token);

    req.adminId = payload.adminId;
    req.adminEmail = payload.email;

    next();
  } catch {
    return ApiResponse.unauthorized(res, 'Invalid or expired token');
  }
}