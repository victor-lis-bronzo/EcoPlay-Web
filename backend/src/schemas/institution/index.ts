import { z } from "zod";
import { OperatorResponseSchema } from "../operator";

export const InstitutionSchema = z.object({
  institutionId: z.number().int(),
  name: z.string(),
  status: z.boolean(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  operators: z.array(OperatorResponseSchema).optional(),
});

export type InstitutionType = z.infer<typeof InstitutionSchema>;
