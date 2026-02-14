import { z } from "zod";

export const Report1Schema = z.object({
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().min(5).max(100).default(20),
  minIngresos: z.preprocess(
    (val) => (val === "" || val === undefined || val === null ? undefined : val),
    z.coerce.number().min(0).optional()
  ),
});

export type Report1Input = z.infer<typeof Report1Schema>;
