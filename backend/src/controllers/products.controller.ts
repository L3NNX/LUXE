// src/controllers/products.controller.ts

import type { Request, Response } from 'express';
import { ProductService } from '../services/product.service.js';
import { ApiResponse } from '../utils/response.util.js';
import type { GetProductsQuery } from '../types/index.js';

// ✅ Helper: safely extract a single string from Express query params
function queryString(value: unknown): string | undefined {
  if (typeof value === 'string') return value;
  return undefined;
}


// ✅ Safe param extractor
const param = (value: string | string[] | undefined): string => {
  if (Array.isArray(value)) return value[0] ?? '';
  return value ?? '';
};

export class ProductsController {

  static async getProducts(req: Request, res: Response) {
    try {
      const query: GetProductsQuery = {
        category: queryString(req.query['category']),
        subCategory: queryString(req.query['sub']),
        size: queryString(req.query['size']),
        color: queryString(req.query['color']),
        sort: (queryString(req.query['sort']) as GetProductsQuery['sort']) ?? 'featured',
        limit: Math.min(parseInt(queryString(req.query['limit']) ?? '10'), 100),
        offset: parseInt(queryString(req.query['offset']) ?? '0'),
      };

      const result = await ProductService.getProducts(query);
      return ApiResponse.paginated(res, result.data, result.total, result.limit, result.offset);
    } catch (error: any) {
      console.error('Error fetching products:', error);
      return ApiResponse.serverError(res, error.message);
    }
  }

  static async getProductById(req: Request, res: Response) {
    try {
  const id = param(req.params['id']);
      if (!id) return ApiResponse.badRequest(res, 'Product ID is required');

      const product = await ProductService.getProductById(id);
      return ApiResponse.success(res, product);
    } catch (error: any) {
      if (error.message === 'Product not found') return ApiResponse.notFound(res, 'Product');
      console.error('Error fetching product:', error);
      return ApiResponse.serverError(res, error.message);
    }
  }

  static async getProductVariants(req: Request, res: Response) {
    try {
      const id = param(req.params['id']);
      if (!id) return ApiResponse.badRequest(res, 'Product ID is required');

      const variants = await ProductService.getProductVariants(id);
      return ApiResponse.success(res, variants);
    } catch (error: any) {
      if (error.message === 'Product not found') return ApiResponse.notFound(res, 'Product');
      console.error('Error fetching variants:', error);
      return ApiResponse.serverError(res, error.message);
    }
  }

  static async searchProducts(req: Request, res: Response) {
    try {
      const q = queryString(req.query['q']);
      if (!q || q.length < 2) {
        return ApiResponse.badRequest(res, 'Search query must be at least 2 characters');
      }
      const products = await ProductService.searchProducts(q, 6);
      return ApiResponse.success(res, products);
    } catch (error: any) {
      console.error('Error searching products:', error);
      return ApiResponse.serverError(res, error.message);
    }
  }
}
