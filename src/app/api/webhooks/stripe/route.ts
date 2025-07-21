import { stripe } from "@/integrations/stripe/stripe.server";
import { NextResponse } from "next/server";
import type Stripe from "stripe";

import { handleStripeWebhook } from "@/integrations/stripe/stripe.webhook";

export async function POST(req: Request) {
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      await (await req.blob()).text(),
      req.headers.get("stripe-signature") as string,
      process.env.STRIPE_WEBHOOK_SECRET as string
    );
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";

    console.error("Webhook Error:", errorMessage);

    return NextResponse.json(
      {
        message: errorMessage,
      },
      { status: 400 }
    );
  }

  try {
    await handleStripeWebhook(event);
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";

    return NextResponse.json(
      {
        message: errorMessage,
      },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      message: "Event processed successfully",
    },
    {
      status: 200,
    }
  );
}
