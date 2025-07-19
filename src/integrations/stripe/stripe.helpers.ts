import { stripe } from "./stripe.server";

import type Stripe from "stripe";
import { StripeCheckoutSessionMetadata } from "./stripe.types";

import { User } from "@/payload-types";

export async function createCheckoutSession({
  lineItems,
  tenantSlug,
  user,
}: {
  lineItems: Stripe.Checkout.SessionCreateParams.LineItem[];
  tenantSlug: string;
  user: User;
}) {
  try {
    const checkoutSession: Stripe.Checkout.Session =
      await stripe.checkout.sessions.create({
        customer_email: user.email,
        success_url: `${process.env.NEXT_PUBLIC_APP_URL}/tenants/${tenantSlug}/checkout?success=true`,
        cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/tenants/${tenantSlug}/checkout?cancel=true`,
        line_items: lineItems,
        mode: "payment",
        invoice_creation: {
          enabled: true,
        },
        metadata: {
          userId: user.id,
        } as StripeCheckoutSessionMetadata,
      });

    return checkoutSession;
  } catch (error) {
    console.error("Error creating checkout session", error);
    throw error;
  }
}
