import { baseProcedure, createTRPCRouter } from "@/trpc/init";
import { paginationSchema } from "@/schemas";

export const tagsRouter = createTRPCRouter({
  getMany: baseProcedure
    .input(paginationSchema)
    .query(async ({ ctx, input }) => {
      const tags = await ctx.db.find({
        collection: "tags",
        page: input.cursor,
        limit: input.limit,
      });

      return tags;
    }),
});
