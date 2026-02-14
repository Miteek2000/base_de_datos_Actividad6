import { z } from "zod";

export const Report2Schema = z.object({
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().min(5).max(100).default(20),
  minGastado: z.preprocess(
    (val) => (val === "" || val === undefined || val === null ? undefined : val),
    z.coerce.number().min(0).optional()
  ),
  minPedidos: z.preprocess(
    (val) => (val === "" || val === undefined || val === null ? undefined : val),
    z.coerce.number().int().min(0).optional()
  ),
});

export type Report2Input = z.infer<typeof Report2Schema>;
