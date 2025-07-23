import { z } from "zod";

export const reviewSchema = z.object({
  description: z.string().min(1, { message: "Description is required" }),
  rating: z.number().min(1, { message: "Rating is required" }).max(5, {
    message: "Rating must be less than 5",
  }),
});

export const createReviewSchema = z.object({
  productId: z.string(),
  ...reviewSchema.shape,
});

export const updateReviewSchema = z.object({
  reviewId: z.string(),
  ...reviewSchema.shape,
});

export const getReviewSchema = z.object({
  productId: z.string(),
});
