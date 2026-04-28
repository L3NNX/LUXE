// src/utils/response.util.ts

import type { Response } from 'express';

export class ApiResponse {
  static success<T>(res: Response, data: T, message = 'Success', statusCode = 200) {
    return res.status(statusCode).json({
      success: true,
      data,
      message,
    });
  }

  static paginated<T>(
    res: Response,
    data: T[],
    total: number,
    limit: number,
    offset: number,
    statusCode = 200
  ) {
    const pages = Math.ceil(total / limit);
    return res.status(statusCode).json({
      success: true,
      data,
      pagination: {
        total,
        limit,
        offset,
        pages,
      },
    });
  }

  static error(
    res: Response,
    message: string,
    code = 'INTERNAL_ERROR',
    statusCode = 500
  ) {
    return res.status(statusCode).json({
      success: false,
      error: message,
      code,
    });
  }

  static notFound(res: Response, resource = 'Resource') {
    return this.error(res, `${resource} not found`, 'NOT_FOUND', 404);
  }

  static badRequest(res: Response, message = 'Invalid request') {
    return this.error(res, message, 'BAD_REQUEST', 400);
  }

  static unauthorized(res: Response, message = 'Unauthorized') {
    return this.error(res, message, 'UNAUTHORIZED', 401);
  }

  static forbidden(res: Response, message = 'Forbidden') {
    return this.error(res, message, 'FORBIDDEN', 403);
  }

  static conflict(res: Response, message: string) {
    return this.error(res, message, 'CONFLICT', 409);
  }

  static serverError(res: Response, message = 'Internal server error') {
    return this.error(res, message, 'INTERNAL_ERROR', 500);
  }
}