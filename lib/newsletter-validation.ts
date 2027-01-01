import { z } from "zod";
import { newsletterInterestValues } from "../types/newsletter.ts";

export const newsletterSubscriptionSchema = z.object({
  name: z.string().trim().max(120).optional(),
  email: z.string().trim().email("Ingresa un correo válido").max(254).transform((value) => value.toLowerCase()),
  interests: z.array(z.enum(newsletterInterestValues)).max(newsletterInterestValues.length)
    .refine((values) => new Set(values).size === values.length, "No repitas una preferencia editorial")
    .default([])
    .transform((values) => values.length ? values : [...newsletterInterestValues]),
  sourcePath: z.string().trim().max(300).regex(/^\/(?:newsletter|evidence|brief(?:\/[a-z0-9-]+)?)$/).default("/newsletter"),
  consent: z.literal(true)
});

export const newsletterTokenSchema = z.string().trim().min(40).max(100).regex(/^[A-Za-z0-9_-]+$/);
export type NewsletterSubscriptionInput = z.infer<typeof newsletterSubscriptionSchema>;
