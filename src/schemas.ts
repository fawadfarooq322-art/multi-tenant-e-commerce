import { z } from "zod";
import { DEFAULT_LIMIT } from "./constants";

export const paginationSchema = z.object({
  cursor: z.number().default(1),
  limit: z.number().default(DEFAULT_LIMIT),
});