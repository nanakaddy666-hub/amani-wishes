import { OrderItem, CustomerInfo } from "@/types/index";

export function buildOrderEmailHtml(
  orderId: string,
  customer: CustomerInfo,
  items: OrderItem[],
  subtotal: number,
  delivery: number,
  total: number
): string {
  const itemsHtml = items
    .map(
      (item) => `
      <tr>
        <td style="padding:10px 12px;border-bottom:1px solid #f0e8d8;font-family:serif;font-size:15px;">${item.name}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #f0e8d8;font-size:13px;color:#888;">${item.category}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #f0e8d8;font-size:13px;">${item.size}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #f0e8d8;font-size:13px;text-align:center;">${item.quantity}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #f0e8d8;font-size:13px;">${item.giftWrap ? "✓ Yes" : "No"}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #f0e8d8;font-size:13px;text-align:right;">$${(item.price * item.quantity).toFixed(2)}</td>
      </tr>`
    )
    .join("");

  return `
<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#faf6ee;font-family:sans-serif;">
  <div style="max-width:600px;margin:40px auto;background:#fff;border:1px solid #e8dcc8;">
    <div style="background:#0e0b07;padding:32px 40px;text-align:center;">
      <h1 style="font-family:Georgia,serif;color:#4ECDC4;margin:0;font-weight:300;letter-spacing:0.2em;font-size:24px;">AMANI WISHES</h1>
      <p style="color:rgba(201,168,76,0.5);font-size:11px;letter-spacing:0.3em;margin:8px 0 0;text-transform:uppercase;">New Order Received</p>
    </div>

    <div style="padding:32px 40px;">
      <p style="font-size:12px;letter-spacing:0.15em;text-transform:uppercase;color:#4ECDC4;margin:0 0 4px;">Order ID</p>
      <p style="font-family:Georgia,serif;font-size:18px;color:#0e0b07;margin:0 0 28px;">#${orderId.slice(0, 8).toUpperCase()}</p>

      <div style="background:#faf6ee;border:1px solid #ede0c4;padding:20px 24px;margin-bottom:28px;">
        <p style="font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#4ECDC4;margin:0 0 12px;">Customer Details</p>
        <table style="width:100%;font-size:14px;border-collapse:collapse;">
          <tr><td style="padding:4px 0;color:#888;width:100px;">Name</td><td>${customer.fullName}</td></tr>
          <tr><td style="padding:4px 0;color:#888;">Phone</td><td>${customer.phone}</td></tr>
          <tr><td style="padding:4px 0;color:#888;">Address</td><td>${customer.address}</td></tr>
          ${customer.notes ? `<tr><td style="padding:4px 0;color:#888;">Notes</td><td>${customer.notes}</td></tr>` : ""}
        </table>
      </div>

      <p style="font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#4ECDC4;margin:0 0 12px;">Order Items</p>

      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <thead>
          <tr style="background:#faf6ee;">
            <th style="padding:10px 12px;text-align:left;">Product</th>
            <th style="padding:10px 12px;text-align:left;">Category</th>
            <th style="padding:10px 12px;text-align:left;">Size</th>
            <th style="padding:10px 12px;text-align:center;">Qty</th>
            <th style="padding:10px 12px;text-align:left;">Gift</th>
            <th style="padding:10px 12px;text-align:right;">Price</th>
          </tr>
        </thead>
        <tbody>${itemsHtml}</tbody>
      </table>

      <div style="text-align:right;margin-top:20px;padding-top:16px;border-top:2px solid #0e0b07;">
        <p>Subtotal: $${subtotal.toFixed(2)}</p>
        <p>Delivery: $${delivery.toFixed(2)}</p>
        <p style="font-family:Georgia,serif;font-size:24px;color:#0e0b07;">Total: $${total.toFixed(2)}</p>
      </div>
    </div>
  </div>
</body>
</html>`;
}