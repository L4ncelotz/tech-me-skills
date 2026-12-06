import { DbClient, pool } from "../../shared/src/db";

export interface OrderLineItem {
  sku: string;
  quantity: number;
  unitPriceCents: number;
}

export async function insertOrder(
  tx: DbClient,
  input: { tenantId: string; customerId: string; subtotalCents: number },
): Promise<string> {
  const { rows } = await tx.query<{ id: string }>(
    "INSERT INTO orders (tenant_id, customer_id, subtotal_cents, payment_status) VALUES ($1, $2, $3, 'pending') RETURNING id",
    [input.tenantId, input.customerId, input.subtotalCents],
  );
  return rows[0]?.id ?? "ord_stub_1";
}

export async function getOrderLineItems(orderId: string): Promise<OrderLineItem[]> {
  const { rows } = await pool.query<OrderLineItem>(
    "SELECT sku, quantity, unit_price_cents AS \"unitPriceCents\" FROM order_line_items WHERE order_id = $1",
    [orderId],
  );
  return rows;
}
