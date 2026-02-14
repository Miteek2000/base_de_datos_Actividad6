import { z } from "zod";

export const Report4Schema = z.object({
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().min(5).max(100).default(30),
});

export type Report4Input = z.infer<typeof Report4Schema>;
