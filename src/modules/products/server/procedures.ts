import { baseProcedure, createTRPCRouter } from "@/trpc/init";
import { getProductByIdSchema, getProductsSchema } from "../schemas";
import { Sort, Where } from "payload";
import { Category } from "@/modules/categories/types";
import { Media, Review, Tenant } from "@/payload-types";
import { TRPCError } from "@trpc/server";

import { headers as getHeaders } from "next/headers";
import { formatProductsData } from "../utils";

export const productsRouter = createTRPCRouter({
  getMany: baseProcedure
    .input(getProductsSchema)
    .query(async ({ ctx, input }) => {
      const where: Where = {
        isArchived: { not_equals: true }, // Only fetch non-archived products
      };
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
      // Only show public products
      else {
        where["isPrivate"] = {
          not_equals: true,
        };
      }

      if (input.search) {
        where["name"] = {
          like: input.search,
        };
      }

      const products = await ctx.db.find({
        collection: "products",
        depth: 2, // Populate category, image, tenant, tenant.image, reviews
        where,
        sort,
        limit: input.limit,
        page: input.cursor,
        select: {
          content: false,
        },
      });

      return formatProductsData(products);
    }),

  getOne: baseProcedure
    .input(getProductByIdSchema)
    .query(async ({ ctx, input }) => {
      const product = await ctx.db.findByID({
        collection: "products",
        id: input.id,
        depth: 2,
        select: {
          content: false,
        },
      });

      if (!product || product.isArchived) {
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

      const reviews = (product.reviews.docs || []) as Review[];
      const reviewCount = reviews.length;

      const averageRating =
        reviews.reduce((acc, review) => acc + review.rating, 0) / reviewCount ||
        0;

      const ratingDistribution: Record<number, number> = {
        5: 0,
        4: 0,
        3: 0,
        2: 0,
        1: 0,
      };

      if (reviewCount > 0) {
        reviews.forEach((review) => {
          const rating = review.rating;
          ratingDistribution[rating] = (ratingDistribution[rating] || 0) + 1;
        });

        Object.keys(ratingDistribution).forEach((key) => {
          const rating = Number(key);
          const count = ratingDistribution[rating] || 0;

          ratingDistribution[rating] = Math.round((count / reviewCount) * 100);
        });
      }

      return {
        ...product,
        isPurchased,
        image: product.image as Media | null,
        tenant: product.tenant as Tenant & { image: Media | null },
        reviewRating: averageRating,
        reviewCount,
        ratingDistribution,
      };
    }),
});
