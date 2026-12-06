import { reverseLedgerEntry } from "../../../packages/billing/src/internal/ledger";
import { getOrderLineItems } from "../../../packages/orders/src/repo";

export async function issueSupportRefund(orderId: string, operatorNote: string) {
  const items = await getOrderLineItems(orderId);
  if (items.length === 0) {
    throw new Error(`Order ${orderId} has no refundable line items`);
  }
  await reverseLedgerEntry(orderId, `admin:${operatorNote}`);
  return { orderId, refundedItemCount: items.length };
}
