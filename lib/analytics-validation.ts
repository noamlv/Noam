import { z } from "zod";
import { isPublicPath } from "@/lib/consent";

const cleanPath = z
  .string()
  .trim()
  .min(1)
  .max(300)
  .refine(isPublicPath, "Ruta inválida");

export const analyticsEventSchema = z.object({
  eventName: z.enum(["page_view", "cta_click", "resource_download"]),
  path: cleanPath,
  target: z.string().trim().max(300).regex(/^[a-zA-Z0-9:/._-]+$/).optional(),
  referrer: z.string().trim().max(180).regex(/^[a-zA-Z0-9.-]+$/).optional()
});
