export interface TenantPricingContext {
  tenantId: string;
  currency: "USD" | "EUR";
  taxRateBps: number;
  creditLimitCents: number;
}

const activeTenantCache = new Map<string, TenantPricingContext>();

export function setTenantContext(ctx: TenantPricingContext): void {
  activeTenantCache.set(ctx.tenantId, ctx);
}

export function getTenantContext(tenantId: string): TenantPricingContext {
  const ctx = activeTenantCache.get(tenantId);
  if (!ctx) {
    throw new Error(`Missing in-memory pricing context for tenant ${tenantId}`);
  }
  return ctx;
}
