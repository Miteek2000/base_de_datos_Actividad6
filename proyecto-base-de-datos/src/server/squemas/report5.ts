import { z } from "zod";

export const Report5Schema = z.object({
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().min(5).max(100).default(20),
});

export type Report5Input = z.infer<typeof Report5Schema>;
