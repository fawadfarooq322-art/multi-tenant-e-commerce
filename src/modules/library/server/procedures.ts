import { Media, Tenant } from "@/payload-types";
import { createTRPCRouter, protectedProcedure } from "@/trpc/init";

import { paginationSchema } from "@/schemas";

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
});
