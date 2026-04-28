// src/controllers/products.controller.ts

import type { Request, Response } from 'express';
import { ProductService } from '../services/product.service.js';
import { ApiResponse } from '../utils/response.util.js';
import type { GetProductsQuery } from '../types/index.js';

export class ProductsController {
  /**
   * GET /api/products
   * Get all products with filtering and pagination
   */
  static async getProducts(req: Request, res: Response) {
    try {
      const query: GetProductsQuery = {
        category: req.query.category as string,
        subCategory: req.query.sub as string,
        size: req.query.size as string,
        color: req.query.color as string,
        sort: (req.query.sort as any) || 'featured',
        limit: Math.min(parseInt(req.query.limit as string) || 10, 100), // Max 100
        offset: parseInt(req.query.offset as string) || 0,
      };

      const result = await ProductService.getProducts(query);

      return ApiResponse.paginated(
        res,
        result.data,
        result.total,
        result.limit,
        result.offset
      );
    } catch (error: any) {
      console.error('Error fetching products:', error);
      return ApiResponse.serverError(res, error.message);
    }
  }

  /**
   * GET /api/products/:id
   * Get single product with all variants and images
   */
  static async getProductById(req: Request, res: Response) {
    try {
      const { id } = req.params;

      if (!id) {
        return ApiResponse.badRequest(res, 'Product ID is required');
      }

      const product = await ProductService.getProductById(id);

      return ApiResponse.success(res, product);
    } catch (error: any) {
      if (error.message === 'Product not found') {
        return ApiResponse.notFound(res, 'Product');
      }
      console.error('Error fetching product:', error);
      return ApiResponse.serverError(res, error.message);
    }
  }

  /**
   * GET /api/products/:id/variants
   * Get all variants for a product
   */
  static async getProductVariants(req: Request, res: Response) {
    try {
      const { id } = req.params;

      if (!id) {
        return ApiResponse.badRequest(res, 'Product ID is required');
      }

      const variants = await ProductService.getProductVariants(id);

      return ApiResponse.success(res, variants);
    } catch (error: any) {
      if (error.message === 'Product not found') {
        return ApiResponse.notFound(res, 'Product');
      }
      console.error('Error fetching variants:', error);
      return ApiResponse.serverError(res, error.message);
    }
  }

  /**
   * GET /api/search
   * Search products by name or brand
   */
  static async searchProducts(req: Request, res: Response) {
    try {
      const { q } = req.query;

      if (!q || typeof q !== 'string' || q.length < 2) {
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