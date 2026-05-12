// src/services/email.service.ts

import { Resend } from 'resend';

const resend = new Resend(process.env['RESEND_API_KEY']);

const FROM = 'onboarding@resend.dev';
const STORE_NAME = 'LUXE';
const TRACKING_URL = (process.env['FRONTEND_URL'] ?? 'http://localhost:5173') + '/order-tracking';

interface OrderEmailData {
  to: string;
  firstName: string;
  orderCode: string;
  items: {
    name: string;
    size: string;
    color: string;
    quantity: number;
    price: number; // in paise
  }[];
  totalAmount: number; // in paise
  paymentMethod: string;
  address: {
    address: string;
    city: string;
    state: string;
    pin: string;
  };
}

export class EmailService {

  static async sendOrderConfirmation(data: OrderEmailData) {
    const itemRows = data.items
      .map(item => `
        <tr>
          <td style="padding:10px 0; border-bottom:1px solid #e8e7e7; font-size:13px; color:#111;">
            ${item.name}
          </td>
          <td style="padding:10px 0; border-bottom:1px solid #e8e7e7; font-size:13px; color:#737373; text-align:center;">
            ${item.size} · ${item.color}
          </td>
          <td style="padding:10px 0; border-bottom:1px solid #e8e7e7; font-size:13px; color:#737373; text-align:center;">
            × ${item.quantity}
          </td>
          <td style="padding:10px 0; border-bottom:1px solid #e8e7e7; font-size:13px; color:#111; text-align:right;">
            ₹${(item.price * item.quantity / 100).toLocaleString('en-IN')}
          </td>
        </tr>
      `)
      .join('');

    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0; padding:0; background:#f4f4f4; font-family:'Helvetica Neue', Helvetica, Arial, sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4; padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px; background:#ffffff;">

          <!-- Header -->
          <tr>
            <td style="background:#000; padding:28px 40px; text-align:center;">
              <h1 style="margin:0; color:#fff; font-size:22px; font-weight:500; letter-spacing:0.2em;">
                ${STORE_NAME}
              </h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:36px 40px;">

              <p style="margin:0 0 6px; font-size:20px; font-weight:500; color:#111; letter-spacing:0.01em;">
                Order Confirmed ✓
              </p>
              <p style="margin:0 0 28px; font-size:14px; color:#737373; line-height:1.6;">
                Hi ${data.firstName}, thank you for your order! We'll get it ready soon.
              </p>

              <!-- Order ID box -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4; margin-bottom:28px;">
                <tr>
                  <td style="padding:16px 20px;">
                    <p style="margin:0 0 4px; font-size:11px; color:#737373; letter-spacing:0.08em; text-transform:uppercase;">
                      Order ID
                    </p>
                    <p style="margin:0; font-size:20px; font-weight:500; color:#111; letter-spacing:0.05em;">
                      ${data.orderCode}
                    </p>
                    <p style="margin:6px 0 0; font-size:12px; color:#737373;">
                      Save this ID to track your order.
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Items -->
              <p style="margin:0 0 12px; font-size:12px; color:#737373; letter-spacing:0.08em; text-transform:uppercase;">
                Items Ordered
              </p>
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
                ${itemRows}
                <!-- Total -->
                <tr>
                  <td colspan="3" style="padding:14px 0 4px; font-size:13px; font-weight:500; color:#111;">
                    Total
                  </td>
                  <td style="padding:14px 0 4px; font-size:16px; font-weight:500; color:#111; text-align:right;">
                    ₹${(data.totalAmount / 100).toLocaleString('en-IN')}
                  </td>
                </tr>
                <tr>
                  <td colspan="4" style="font-size:11px; color:#737373; padding-bottom:4px;">
                    GST and Shipping included · Shipping FREE
                  </td>
                </tr>
              </table>

              <!-- Details row -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
                <tr>
                  <td width="50%" style="vertical-align:top; padding-right:12px;">
                    <p style="margin:0 0 6px; font-size:11px; color:#737373; letter-spacing:0.08em; text-transform:uppercase;">
                      Payment
                    </p>
                    <p style="margin:0; font-size:13px; color:#111;">
                      ${data.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Razorpay'}
                    </p>
                  </td>
                  <td width="50%" style="vertical-align:top;">
                    <p style="margin:0 0 6px; font-size:11px; color:#737373; letter-spacing:0.08em; text-transform:uppercase;">
                      Delivering To
                    </p>
                    <p style="margin:0; font-size:13px; color:#111; line-height:1.5;">
                      ${data.address.address}<br/>
                      ${data.address.city}, ${data.address.state} – ${data.address.pin}
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Track CTA -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
                <tr>
                  <td>
                    <a href="${TRACKING_URL}"
                       style="display:inline-block; background:#000; color:#fff; text-decoration:none; padding:13px 28px; font-size:12px; letter-spacing:0.1em; text-transform:uppercase;">
                      Track My Order →
                    </a>
                  </td>
                </tr>
                <tr>
                  <td style="padding-top:8px;">
                    <p style="margin:0; font-size:12px; color:#737373;">
                      Use Order ID <strong style="color:#111;">${data.orderCode}</strong> and your email to track.
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Divider -->
              <hr style="border:none; border-top:1px solid #e8e7e7; margin:0 0 20px;" />

              <!-- Trust row -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td width="33%" style="text-align:center; padding:8px 4px;">
                    <p style="margin:0 0 4px; font-size:18px;">📦</p>
                    <p style="margin:0; font-size:11px; color:#737373;">5-Day Returns</p>
                  </td>
                  <td width="33%" style="text-align:center; padding:8px 4px;">
                    <p style="margin:0 0 4px; font-size:18px;">🚚</p>
                    <p style="margin:0; font-size:11px; color:#737373;">Free Shipping</p>
                  </td>
                  <td width="33%" style="text-align:center; padding:8px 4px;">
                    <p style="margin:0 0 4px; font-size:18px;">💬</p>
                    <p style="margin:0; font-size:11px; color:#737373;">WhatsApp Support</p>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#f4f4f4; padding:20px 40px; text-align:center;">
              <p style="margin:0; font-size:11px; color:#aaa; letter-spacing:0.05em;">
                © 2026 LUXE · All rights reserved
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>
    `;

    await resend.emails.send({
      from: FROM,
      to: data.to,
      subject: `Order Confirmed – ${data.orderCode} | ${STORE_NAME}`,
      html,
    });
  }
}