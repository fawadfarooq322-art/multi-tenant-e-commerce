import { stripe } from "@/integrations/stripe/stripe.server";
import { getPayload } from "payload";
import type Stripe from "stripe";

import { ExpandedLineItem } from "@/integrations/stripe/stripe.types";
import config from "@/payload.config";

export async function handleStripeWebhook(event: Stripe.Event) {
  console.log("Webhook received: ", event.id);

  const payload = await getPayload({ config });

  const permittedEvents: string[] = [
    "checkout.session.completed",
    "account.updated",
  ];

  if (permittedEvents.includes(event.type)) {
    console.log("Event type is permitted: ", event.type);

    let checkoutSession;

    try {
      switch (event.type) {
        case "checkout.session.completed":
          checkoutSession = event.data.object as Stripe.Checkout.Session;

          const userId = checkoutSession.metadata?.userId;

          if (!userId) {
            throw new Error("User ID is required");
          }

          const user = await payload.findByID({
            collection: "users",
            id: userId,
          });

          if (!user) {
            throw new Error("User not found");
          }

          const expandedSession = await stripe.checkout.sessions.retrieve(
            checkoutSession.id,
            {
              expand: ["line_items.data.price.product"],
            },
            {
              stripeAccount: event.account,
            }
          );

          if (
            !Array.isArray(expandedSession.line_items?.data) ||
            expandedSession.line_items.data.length === 0
          ) {
            throw new Error("No line items found");
          }

          const lineItems = expandedSession.line_items
            .data as ExpandedLineItem[];

          for (const item of lineItems) {
            await payload.create({
              collection: "orders",
              data: {
                stripeCheckoutSessionId: checkoutSession.id,
                name: item.price.product.name,
                user: user.id,
                product: item.price.product.metadata.id,
              },
            });
          }

          break;

        case "account.updated":
          const account = event.data.object as Stripe.Account;

          await payload.update({
            collection: "tenants",
            where: {
              stripeAccountId: {
                equals: account.id,
              },
            },
            data: {
              stripeDetailsSubmitted: account.details_submitted,
            },
          });

          break;

        default:
          console.log("Unhandled event type: ", event.type);
          break;
      }
    } catch (error) {
      console.error("Error processing event: ", error);
      throw new Error("Error processing event");
    }
  }
}
