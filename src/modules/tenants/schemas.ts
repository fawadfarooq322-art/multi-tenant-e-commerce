import { z } from "zod";

export const getTenantSchema = z.object({
  slug: z.string(),
});
