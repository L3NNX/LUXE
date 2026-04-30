// src/utils/orderCodeGenerator.ts
 
/**
 * Generates a unique order code like "LUXE4XK9P2"
 * Format: LUXE + 6 alphanumeric characters (uppercase)
 */
export function generateOrderCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = 'LUXE';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}
 
