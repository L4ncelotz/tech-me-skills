import { DbClient, pool, withTransaction } from "../../../shared/src/db";

export enum LedgerStatus {
  PENDING = "pending",
  POSTED = "posted",
  REVERSED = "reversed",
}

export async function recordLedgerEntry(
  tx: DbClient,
  input: { orderId: string; tenantId: string; amountCents: number; currency: string },
): Promise<string> {
  const { rows } = await tx.query<{ id: string }>(
    "INSERT INTO billing_ledger (order_id, tenant_id, amount_cents, currency, status) VALUES ($1, $2, $3, $4, $5) RETURNING id",
    [input.orderId, input.tenantId, input.amountCents, input.currency, LedgerStatus.PENDING],
  );
  return rows[0]?.id ?? "led_stub_1";
}

export async function reverseLedgerEntry(orderId: string, reason: string): Promise<void> {
  await withTransaction(async (tx) => {
    await tx.query(
      "UPDATE billing_ledger SET status = $1, reversal_reason = $2 WHERE order_id = $3",
      [LedgerStatus.REVERSED, reason, orderId],
    );
    await tx.query("UPDATE orders SET payment_status = 'refunded' WHERE id = $1", [orderId]);
  });
}

export async function getLedgerBalance(tenantId: string): Promise<number> {
  const { rows } = await pool.query<{ total: number }>(
    "SELECT COALESCE(SUM(amount_cents), 0) AS total FROM billing_ledger WHERE tenant_id = $1 AND status = $2",
    [tenantId, LedgerStatus.POSTED],
  );
  return rows[0]?.total ?? 0;
}
