import { baseProcedure, createTRPCRouter } from "@/trpc/init";
import { getProductsSchema } from "../schemas";
import { Where } from "payload";
import { Category } from "@/modules/categories/types";

export const productsRouter = createTRPCRouter({
  getMany: baseProcedure
    .input(getProductsSchema)
    .query(async ({ ctx, input }) => {
      const where: Where = {};

      if (input.minPrice && input.maxPrice) {
        where["price"] = {
          greater_than_equal: input.minPrice,
          less_than_equal: input.maxPrice,
        };
      } else if (input.minPrice) {
        where["price"] = {
          greater_than_equal: input.minPrice,
        };
      } else if (input.maxPrice) {
        where["price"] = {
          less_than_equal: input.maxPrice,
        };
      }

      if (input.category) {
        const categoriesData = await ctx.db.find({
          collection: "categories",
          limit: 1,
          depth: 1, // Populate subcategories. subcategories[0] will be a type of Category
          pagination: false,
          where: {
            slug: { equals: input.category },
          },
        });

        const formattedCategories = categoriesData.docs.map((category) => ({
          ...category,
          subcategories: (category.subcategories?.docs ?? []).map(
            (subcategory) => {
              return {
                ...(subcategory as Category),
                subcategories: undefined,
              };
            }
          ),
        }));

        const parentCategory = formattedCategories[0];
        let subcategorySlugs: string[] = [];

        if (parentCategory) {
          subcategorySlugs = parentCategory.subcategories.map(
            (subcategory) => subcategory.slug
          );

          where["category.slug"] = {
            in: [parentCategory.slug, ...subcategorySlugs],
          };
        }
      }

      const products = await ctx.db.find({
        collection: "products",
        depth: 1, // Populate category and image
        where,
      });

      return products;
    }),
});
