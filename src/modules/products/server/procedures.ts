import { baseProcedure, createTRPCRouter } from "@/trpc/init";
import { getProductByIdSchema, getProductsSchema } from "../schemas";
import { Sort, Where } from "payload";
import { Category } from "@/modules/categories/types";
import { Media, Tenant } from "@/payload-types";
import { TRPCError } from "@trpc/server";

import { headers as getHeaders } from "next/headers";

export const productsRouter = createTRPCRouter({
  getMany: baseProcedure
    .input(getProductsSchema)
    .query(async ({ ctx, input }) => {
      const where: Where = {};
      const sort: Sort = input.sort;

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

      if (input.tags && input.tags.length > 0) {
        where["tags.id"] = {
          in: input.tags,
        };
      }

      if (input.tenantSlug) {
        where["tenant.slug"] = {
          equals: input.tenantSlug,
        };
      }

      const products = await ctx.db.find({
        collection: "products",
        depth: 2, // Populate category image, tenant and tenant.image
        where,
        sort,
        limit: input.limit,
        page: input.cursor,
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

  getOne: baseProcedure
    .input(getProductByIdSchema)
    .query(async ({ ctx, input }) => {
      const product = await ctx.db.findByID({
        collection: "products",
        id: input.id,
        depth: 2,
      });

      if (!product) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Product not found",
        });
      }

      const headers = await getHeaders();
      const session = await ctx.db.auth({ headers });

      let isPurchased = false;

      if (session.user) {
        const ordersData = await ctx.db.find({
          collection: "orders",
          limit: 1,
          pagination: false,
          where: {
            and: [
              {
                product: {
                  equals: input.id,
                },
              },
              {
                user: {
                  equals: session.user.id,
                },
              },
            ],
          },
        });

        if (ordersData.docs.length > 0) {
          isPurchased = true;
        }
      }

      return {
        ...product,
        isPurchased,
        image: product.image as Media | null,
        tenant: product.tenant as Tenant & { image: Media | null },
      };
    }),
});
