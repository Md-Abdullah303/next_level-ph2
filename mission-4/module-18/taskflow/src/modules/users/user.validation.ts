import { z } from "zod";

export const createUserSchema = z.object({
  name: z
    .string({ error: "Name required string!" })
    .trim()
    .min(1, { error: "Too Short!" })
    .max(255, { error: "Too Long!" }),
  age: z.int().min(0, { error: "Too Short!" }),
  email: z.email().max(255).toLowerCase(),
  phone: z
    .string()
    .trim()
    .min(7, { error: "Too Short!" })
    .max(255, { error: "Too Long!" }),
  address: z
    .string({ error: "Address required string!" })
    .trim()
    .min(1, { error: "Too Short!" })
    .max(255),
});

export const updateUserSchema = createUserSchema
  .exactPartial()
  .refine((data) => Object.keys(data).length > 0, {
    error: "Send at least one field to update",
  });

export type createUserInputType = z.infer<typeof createUserSchema>;
export type updateUserInputType = z.infer<typeof updateUserSchema>;
