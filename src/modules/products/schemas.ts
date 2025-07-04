import { z } from "zod";
import { SORT_OPTIONS } from "./constants";

export const getProductsSchema = z.object({
  category: z.string().optional().nullable(),
  minPrice: z.string().optional().nullable(),
  maxPrice: z.string().optional().nullable(),
  tags: z.array(z.string()).optional().nullable(),
  sort: z
    .enum(SORT_OPTIONS.map((option) => option.value) as [string, ...string[]])
    .default(SORT_OPTIONS[0].value),
});
