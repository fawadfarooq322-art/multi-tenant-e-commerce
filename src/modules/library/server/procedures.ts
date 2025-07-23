import { Media, Tenant } from "@/payload-types";
import { createTRPCRouter, protectedProcedure } from "@/trpc/init";

import { paginationSchema } from "@/schemas";
import { z } from "zod";
import { TRPCError } from "@trpc/server";

export const libraryRouter = createTRPCRouter({
  getMany: protectedProcedure
    .input(paginationSchema)
    .query(async ({ ctx, input }) => {
      const user = ctx.session.user;

      const orders = await ctx.db.find({
        collection: "orders",
        depth: 0, // Just get the ids
        limit: input.limit,
        page: input.cursor,
        where: {
          user: {
            equals: user.id,
          },
        },
      });

      const productIds = orders.docs.map((order) => order.product);

      const products = await ctx.db.find({
        collection: "products",
        pagination: false,
        where: {
          id: {
            in: productIds,
          },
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

  getOne: protectedProcedure
    .input(z.object({ productId: z.string() }))
    .query(async ({ ctx, input }) => {
      const { productId } = input;

      const ordersData = await ctx.db.find({
        collection: "orders",
        limit: 1,
        pagination: false,
        where: {
          and: [
            {
              product: {
                equals: productId,
              },
            },
            {
              user: {
                equals: ctx.session.user.id,
              },
            },
          ],
        },
      });

      const order = ordersData.docs[0];

      if (!order) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Product not found in your library",
        });
      }

      const product = await ctx.db.findByID({
        collection: "products",
        id: productId,
      });

      if (!product) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Product not found",
        });
      }

      return product;
    }),
});
