import { createTRPCRouter, protectedProcedure } from "@/trpc/init";

import { TRPCError } from "@trpc/server";

import {
  createReviewSchema,
  getReviewSchema,
  updateReviewSchema,
} from "../schemas";

export const reviewsRouter = createTRPCRouter({
  create: protectedProcedure
    .input(createReviewSchema)
    .mutation(async ({ ctx, input }) => {
      const user = ctx.session.user;
      const { productId, description, rating } = input;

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

      const existingReview = await ctx.db.find({
        collection: "reviews",
        where: {
          and: [
            {
              product: {
                equals: productId,
              },
            },
            {
              user: {
                equals: user.id,
              },
            },
          ],
        },
      });

      if (existingReview.docs.length > 0) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "You have already reviewed this product",
        });
      }

      const review = await ctx.db.create({
        collection: "reviews",
        data: {
          user: user.id,
          product: productId,
          description,
          rating,
        },
      });

      return review;
    }),

  update: protectedProcedure
    .input(updateReviewSchema)
    .mutation(async ({ ctx, input }) => {
      const user = ctx.session.user;
      const { reviewId, description, rating } = input;

      const review = await ctx.db.findByID({
        collection: "reviews",
        id: reviewId,
        depth: 0,
      });

      if (!review) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Review not found",
        });
      }

      if (review.user !== user.id) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "You are not allowed to update this review",
        });
      }

      const updatedReview = await ctx.db.update({
        collection: "reviews",
        id: reviewId,
        data: {
          description,
          rating,
        },
      });

      return updatedReview;
    }),

  getOne: protectedProcedure
    .input(getReviewSchema)
    .query(async ({ ctx, input }) => {
      const user = ctx.session.user;
      const { productId } = input;

      const review = await ctx.db.find({
        collection: "reviews",
        where: {
          and: [
            { product: { equals: productId } },
            { user: { equals: user.id } },
          ],
        },
      });

      if (review.docs.length === 0) {
        return null;
      }

      return review.docs[0];
    }),
});
