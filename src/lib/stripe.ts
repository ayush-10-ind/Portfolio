// Placeholder client for Stripe integrations
// Sets up structures for billing, client retainers, and dynamic proposals.

export interface IStripeSessionPayload {
  priceId: string;
  customerId: string;
  metadata?: Record<string, string>;
}

export const stripeMock = {
  createCheckoutSession: async (payload: IStripeSessionPayload): Promise<{ checkoutUrl: string }> => {
    console.info("[Stripe Client] Generating checkout session for price:", payload.priceId);
    return { checkoutUrl: "https://stripe.com/mock-checkout-session" };
  },
  fetchCustomerBillingPortal: async (customerId: string): Promise<{ portalUrl: string }> => {
    console.info("[Stripe Client] Resolving customer billing portal:", customerId);
    return { portalUrl: "https://billing.stripe.com/mock-customer-portal" };
  },
};
