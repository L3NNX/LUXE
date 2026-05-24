// src/controllers/admin.controller.ts

import type { Request, Response } from 'express';
import { AdminService } from '../services/admin.service.js';
import { ApiResponse } from '../utils/response.util.js';

const param = (value: string | string[] | undefined): string => {
  if (Array.isArray(value)) return value[0] ?? '';
  return value ?? '';
};

export class AdminController {

  // ── Auth ──────────────────────────────────────────────────────────────────

  static async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return ApiResponse.badRequest(res, 'Email and password are required');
      }

      const result = await AdminService.login(email, password);
      return ApiResponse.success(res, result, 'Login successful');

    } catch (error: any) {
      if (error.message === 'Invalid credentials') {
        return ApiResponse.unauthorized(res, 'Invalid email or password');
      }
      console.error('Admin login error:', error);
      return ApiResponse.serverError(res);
    }
  }

  // ── Dashboard ─────────────────────────────────────────────────────────────

  static async getDashboard(req: Request, res: Response) {
    try {
      const stats = await AdminService.getDashboardStats();
      return ApiResponse.success(res, stats);
    } catch (error: any) {
      console.error('Dashboard error:', error);
      return ApiResponse.serverError(res);
    }
  }

  // ── Orders ────────────────────────────────────────────────────────────────

  static async getOrders(req: Request, res: Response) {
    try {
      // ✅ Fix: cast query param to string safely
      const status = typeof req.query['status'] === 'string'
        ? req.query['status']
        : undefined;
 
      const orders = await AdminService.getAllOrders(status);
      return ApiResponse.success(res, orders);
    } catch (error: any) {
      console.error('Get orders error:', error);
      return ApiResponse.serverError(res);
    }
  }


  static async updateOrderStatus(req: Request, res: Response) {
    try {
      const id = param(req.params['id']);           
      const { orderStatus } = req.body;

      if (!orderStatus) {
        return ApiResponse.badRequest(res, 'orderStatus is required');
      }

      const updated = await AdminService.updateOrderStatus(id, orderStatus);
      return ApiResponse.success(res, updated, 'Order status updated');

    } catch (error: any) {
      if (error.message === 'Order not found') return ApiResponse.notFound(res, 'Order');
      if (error.message.startsWith('Invalid status')) return ApiResponse.badRequest(res, error.message);
      console.error('Update order error:', error);
      return ApiResponse.serverError(res);
    }
  }

  // ── Products ──────────────────────────────────────────────────────────────

  static async getProducts(req: Request, res: Response) {
    try {
      const products = await AdminService.getAllProducts();
      return ApiResponse.success(res, products);
    } catch (error: any) {
      console.error('Get products error:', error);
      return ApiResponse.serverError(res);
    }
  }

  static async createProduct(req: Request, res: Response) {
    try {
      const { name, brand, category, subCategory, description, variants, images } = req.body;

      if (!name || !brand || !category || !subCategory) {
        return ApiResponse.badRequest(res, 'name, brand, category, subCategory are required');
      }
      if (!variants?.length) {
        return ApiResponse.badRequest(res, 'At least one variant is required');
      }
      if (!images?.length) {
        return ApiResponse.badRequest(res, 'At least one image is required');
      }

      const product = await AdminService.createProduct({
        name, brand, category, subCategory, description, variants, images,
      });

      return ApiResponse.success(res, product, 'Product created', 201);

    } catch (error: any) {
      console.error('Create product error:', error);
      return ApiResponse.serverError(res);
    }
  }

  static async updateProduct(req: Request, res: Response) {
    try {
       const id = param(req.params['id']);         
      const updated = await AdminService.updateProduct(id, req.body);
      return ApiResponse.success(res, updated, 'Product updated');
    } catch (error: any) {
      if (error.message === 'Product not found') return ApiResponse.notFound(res, 'Product');
      console.error('Update product error:', error);
      return ApiResponse.serverError(res);
    }
  }

  static async deleteProduct(req: Request, res: Response) {
    try {
       const id = param(req.params['id']);   
      await AdminService.deleteProduct(id);
      return ApiResponse.success(res, null, 'Product deleted');
    } catch (error: any) {
      if (error.message === 'Product not found') return ApiResponse.notFound(res, 'Product');
      console.error('Delete product error:', error);
      return ApiResponse.serverError(res);
    }
  }

  // ── Inventory ─────────────────────────────────────────────────────────────

  static async updateVariantStock(req: Request, res: Response) {
    try {
          const id = param(req.params['id']); 
      const { stock } = req.body;

      if (stock === undefined || stock === null) {
        return ApiResponse.badRequest(res, 'stock is required');
      }
      if (typeof stock !== 'number') {
        return ApiResponse.badRequest(res, 'stock must be a number');
      }

      const updated = await AdminService.updateVariantStock(id, stock);
      return ApiResponse.success(res, updated, 'Stock updated');

    } catch (error: any) {
      if (error.message === 'Variant not found') return ApiResponse.notFound(res, 'Variant');
      if (error.message === 'Stock cannot be negative') return ApiResponse.badRequest(res, error.message);
      console.error('Update stock error:', error);
      return ApiResponse.serverError(res);
    }
  }
}
