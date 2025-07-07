import { baseProcedure, createTRPCRouter } from "@/trpc/init";
import { getTenantSchema } from "../schemas";
import { TRPCError } from "@trpc/server";

export const tenantsRouter = createTRPCRouter({
  getOne: baseProcedure.input(getTenantSchema).query(async ({ ctx, input }) => {
    const tenantsData = await ctx.db.find({
      collection: "tenants",
      where: {
        slug: {
          equals: input.slug,
        },
      },
      limit: 1,
      pagination: false,
    });

    if (tenantsData.docs.length === 0) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Tenant not found",
      });
    }

    return tenantsData.docs[0];
  }),
});
