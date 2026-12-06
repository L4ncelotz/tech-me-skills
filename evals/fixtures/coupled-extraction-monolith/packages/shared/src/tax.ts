import { getOrderLineItems } from "../../orders/src/repo";
import { getTenantContext } from "./session-cache";

export async function calculateOrderTax(orderId: string, tenantId: string): Promise<number> {
  const lines = await getOrderLineItems(orderId);
  const { taxRateBps } = getTenantContext(tenantId);
  const subtotalCents = lines.reduce((sum, item) => sum + item.unitPriceCents * item.quantity, 0);
  return Math.round((subtotalCents * taxRateBps) / 10_000);
}
