"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";

export function LanguageSwitch({ compact = false, menu = false }: { compact?: boolean; menu?: boolean }) {
  const english = usePathname() === "/en";
  const lang = english ? "es" : "en";
  const label = english ? "Español" : "English";

  return (
    <NextLink
      href={english ? "/" : "/en"}
      hrefLang={lang}
      lang={lang}
      aria-label={label}
      className={compact
        ? "inline-flex min-h-11 min-w-11 items-center justify-center text-xs font-semibold tracking-[0.1em] text-muted transition-colors hover:text-ink"
        : menu ? "block px-3 py-3 text-sm font-medium text-muted hover:text-ink" : "hover:text-white"}
    >
      {compact ? lang.toUpperCase() : label}
    </NextLink>
  );
}
