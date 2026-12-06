import { createPendingInvoice } from "../../billing/src/invoice";
import { withTransaction } from "../../shared/src/db";
import { setTenantContext, TenantPricingContext } from "../../shared/src/session-cache";
import { insertOrder } from "./repo";

export async function submitCheckout(input: {
  tenant: TenantPricingContext;
  customerId: string;
  subtotalCents: number;
}) {
  setTenantContext(input.tenant);

  return withTransaction(async (tx) => {
    const orderId = await insertOrder(tx, {
      tenantId: input.tenant.tenantId,
      customerId: input.customerId,
      subtotalCents: input.subtotalCents,
    });

    const invoice = await createPendingInvoice(tx, {
      orderId,
      tenantId: input.tenant.tenantId,
      subtotalCents: input.subtotalCents,
    });

    return { orderId, invoiceId: invoice.invoiceId, totalCents: invoice.totalCents };
  });
}
