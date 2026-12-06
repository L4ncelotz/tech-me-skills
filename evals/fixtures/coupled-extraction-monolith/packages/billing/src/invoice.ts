import { DbClient } from "../../shared/src/db";
import { getTenantContext } from "../../shared/src/session-cache";
import { calculateOrderTax } from "../../shared/src/tax";
import { recordLedgerEntry } from "./internal/ledger";

export async function createPendingInvoice(
  tx: DbClient,
  input: { orderId: string; tenantId: string; subtotalCents: number },
) {
  const tenant = getTenantContext(input.tenantId);
  const taxCents = await calculateOrderTax(input.orderId, input.tenantId);
  const totalCents = input.subtotalCents + taxCents;

  if (totalCents > tenant.creditLimitCents) {
    throw new Error(`Invoice ${totalCents} exceeds tenant credit limit ${tenant.creditLimitCents}`);
  }

  const invoiceId = await recordLedgerEntry(tx, {
    orderId: input.orderId,
    tenantId: input.tenantId,
    amountCents: totalCents,
    currency: tenant.currency,
  });

  return { invoiceId, totalCents, currency: tenant.currency };
}
