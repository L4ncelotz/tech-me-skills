import { LedgerStatus } from "../../../packages/billing/src/internal/ledger";
import { pool } from "../../../packages/shared/src/db";

export async function runMonthlyFinanceClose(monthPrefix: string) {
  const { rows } = await pool.query<{
    tenant_id: string;
    order_count: number;
    billed_cents: number;
  }>(
    `SELECT o.tenant_id,
            COUNT(DISTINCT o.id) AS order_count,
            COALESCE(SUM(bl.amount_cents), 0) AS billed_cents
       FROM orders o
       JOIN billing_ledger bl ON bl.order_id = o.id
       LEFT JOIN order_line_items li ON li.order_id = o.id
      WHERE o.created_at::text LIKE $1
        AND bl.status = $2
      GROUP BY o.tenant_id`,
    [`${monthPrefix}%`, LedgerStatus.POSTED],
  );
  return rows;
}
