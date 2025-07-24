import { createTRPCRouter, protectedProcedure } from "@/trpc/init";

import { formatProductsData } from "@/modules/products/utils";
import { paginationSchema } from "@/schemas";
import { TRPCError } from "@trpc/server";
import { z } from "zod";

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
        depth: 2, // Populate category, image, tenant, tenant.image, reviews
        pagination: false,
        where: {
          id: {
            in: productIds,
          },
        },
      });

      return formatProductsData(products);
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
