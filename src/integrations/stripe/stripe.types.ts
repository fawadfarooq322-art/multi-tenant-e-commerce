export type StripeProductMetadata = {
  id: string;
  name: string;
  price: number;
  stripeAccountId: string;
};

export type StripeCheckoutSessionMetadata = {
  userId: string;
};
