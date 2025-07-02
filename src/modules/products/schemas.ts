import { z } from "zod";

export const getProductsSchema = z.object({
  category: z.string().optional().nullable(),
  minPrice: z.string().optional().nullable(),
  maxPrice: z.string().optional().nullable(),
});
