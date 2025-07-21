import type Stripe from "stripe";

export type StripeProductMetadata = {
  id: string;
  name: string;
  price: number;
  stripeAccountId: string;
};

export type StripeCheckoutSessionMetadata = {
  userId: string;
};

export type ExpandedLineItem = Stripe.LineItem & {
  price: Stripe.Price & {
    product: Stripe.Product & {
      metadata: StripeProductMetadata;
    };
  };
};
