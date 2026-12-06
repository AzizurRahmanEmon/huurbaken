import { z } from "zod";

import { propertyTypes } from "@/lib/property-types";

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40).optional(),
  address: z.string().trim().min(4).max(240),
  type: z.enum(propertyTypes),
  units: z
    .string()
    .trim()
    .regex(/^\d+$/)
    .max(6)
    .optional()
    .or(z.literal("")),
  info: z.string().trim().max(2000).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
