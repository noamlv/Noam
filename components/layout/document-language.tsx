"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { siteLanguage } from "@/lib/site-languages";

// Match the prerendered document and subsequent client navigation without request headers.
export function DocumentLanguage({ children }: { children: ReactNode }) {
  const language = siteLanguage(usePathname());
  return <html lang={language.idioma} suppressHydrationWarning>{children}</html>;
}
