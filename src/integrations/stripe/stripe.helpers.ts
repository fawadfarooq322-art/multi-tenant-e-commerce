import { stripe } from "./stripe.server";

import type Stripe from "stripe";
import { StripeCheckoutSessionMetadata } from "./stripe.types";

import { Tenant, User } from "@/payload-types";
import { getTenantUrl } from "@/modules/tenants/utils";

export async function createCheckoutSession({
  lineItems,
  tenant,
  user,
  platformFeeAmount,
}: {
  lineItems: Stripe.Checkout.SessionCreateParams.LineItem[];
  tenant: Tenant;
  user: User;
  platformFeeAmount: number;
}) {
  try {
    const domain = getTenantUrl(tenant.slug);

    const checkoutSession: Stripe.Checkout.Session =
      await stripe.checkout.sessions.create(
        {
          customer_email: user.email,
          success_url: `${domain}}/checkout?success=true`,
          cancel_url: `${domain}}/checkout?cancel=true`,
          line_items: lineItems,
          mode: "payment",
          invoice_creation: {
            enabled: true,
          },
          metadata: {
            userId: user.id,
          } as StripeCheckoutSessionMetadata,
          payment_intent_data: {
            application_fee_amount: platformFeeAmount,
          },
        },
        {
          stripeAccount: tenant.stripeAccountId,
        }
      );

    return checkoutSession;
  } catch (error) {
    console.error("Error creating checkout session", error);
    throw error;
  }
}
