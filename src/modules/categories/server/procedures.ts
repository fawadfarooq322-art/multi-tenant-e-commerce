import { Category } from "@/payload-types";
import { baseProcedure, createTRPCRouter } from "@/trpc/init";

export const categoriesRouter = createTRPCRouter({
  getMany: baseProcedure.query(async ({ ctx }) => {
    const categories = await ctx.db.find({
      collection: "categories",
      depth: 1,
      where: {
        parent: {
          exists: false,
        },
      },
      pagination: false,
      sort: "name",
    });

    const formattedCategories = categories.docs.map((category) => ({
      ...category,
      subcategories: (category.subcategories?.docs ?? []).map((subcategory) => {
        return {
          ...(subcategory as Category),
          subcategories: undefined,
        };
      }),
    }));

    return formattedCategories;
  }),
});
