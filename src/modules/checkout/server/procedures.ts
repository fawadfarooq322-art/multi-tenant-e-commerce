import { Media, Tenant } from "@/payload-types";

import {
  baseProcedure,
  createTRPCRouter,
  protectedProcedure,
} from "@/trpc/init";
import { TRPCError } from "@trpc/server";

import { z } from "zod";

import type Stripe from "stripe";
import { StripeProductMetadata } from "@/integrations/stripe/stripe.types";
import { createCheckoutSession } from "@/integrations/stripe/stripe.helpers";

export const checkoutRouter = createTRPCRouter({
  getProducts: baseProcedure
    .input(
      z.object({
        productIds: z.array(z.string()),
      })
    )
    .query(async ({ input, ctx }) => {
      const { productIds } = input;

      const products = await ctx.db.find({
        collection: "products",
        depth: 2,
        where: {
          id: {
            in: productIds,
          },
        },
        select: {
          content: false,
        },
      });

      return {
        ...products,
        docs: products.docs.map((product) => ({
          ...product,
          image: product.image as Media | null,
          tenant: product.tenant as Tenant & { image: Media | null },
          reviewRating: 4.5,
          reviewCount: 10,
        })),
      };
    }),

  purchase: protectedProcedure
    .input(
      z.object({
        productIds: z.array(z.string()),
        tenantSlug: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { productIds, tenantSlug } = input;

      const products = await ctx.db.find({
        collection: "products",
        depth: 2,
        where: {
          and: [
            {
              id: { in: productIds },
            },
            {
              "tenant.slug": { equals: tenantSlug },
            },
          ],
        },
        select: {
          content: false,
        },
      });

      if (products.totalDocs !== productIds.length) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "One or more products not found",
        });
      }

      const tenantsData = await ctx.db.find({
        collection: "tenants",
        depth: 2,
        where: {
          slug: { equals: tenantSlug },
        },
      });

      const tenant = tenantsData.docs[0];

      if (!tenant) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Tenant not found",
        });
      }

      const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] =
        products.docs.map((product) => ({
          quantity: 1,
          price_data: {
            unit_amount: product.price * 100, // Stripe expects the price in cents
            currency: "usd",
            product_data: {
              name: product.name,
              metadata: {
                id: product.id,
                name: product.name,
                price: product.price,
                stripeAccountId: tenant.stripeAccountId,
              } as StripeProductMetadata,
            },
          },
        }));

      const checkoutSession = await createCheckoutSession({
        lineItems,
        tenantSlug,
        user: ctx.session.user,
      });

      if (!checkoutSession.url) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to create checkout session",
        });
      }

      return {
        checkoutSessionUrl: checkoutSession.url,
      };
    }),
});
