# Commerce Workspace (Eval Fixture Only)

Modular TypeScript monorepo for a B2B order and invoicing platform running on Node.js and PostgreSQL.

## Workspace Layout

- `packages/orders` — Order intake, checkout flow, and order line items
- `packages/billing` — Invoice generation and accounting ledger entries
- `packages/shared` — Database helpers, tax calculation, and request/tenant utilities
- `apps/admin` — Internal support and refund tooling
- `apps/reports` — Monthly finance close and reconciliation jobs

## Local Development

```bash
npm install
npm run dev
```

All packages share a single PostgreSQL database configured via `DATABASE_URL`.
