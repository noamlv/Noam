"use client";

import { Menu } from "lucide-react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { NoamLogo } from "@/components/brand/NoamLogo";
import { LanguageSwitch } from "@/components/layout/language-switch";
import { SiteSearchTrigger } from "@/components/search/site-search-trigger";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";

const primaryNav = siteConfig.nav.filter((item) => item.href !== "/");

function subscribeToScroll(notify: () => void) {
  window.addEventListener("scroll", notify, { passive: true });
  return () => window.removeEventListener("scroll", notify);
}

function HeaderLogo() {
  const scrolled = useSyncExternalStore(subscribeToScroll, () => window.scrollY >= 64, () => false);
  return <NoamLogo variant="navigation" className={scrolled ? "noam-brand-nav--scrolled" : ""} aria-hidden="true" />;
}

export function SiteHeader() {
  const pathname = usePathname();
  const english = pathname === "/en";
  const links = primaryNav.map((item) => (
    <li key={item.href}>
      <NextLink
        href={item.href}
        hrefLang="es"
        aria-current={pathname === item.href ? "page" : undefined}
        className="block px-3 py-3 text-sm font-medium text-ink transition-colors lg:whitespace-nowrap lg:px-0 lg:text-[13px] lg:text-ink/70 lg:hover:text-ink"
      >
        {english ? item.labelEn : item.label}
      </NextLink>
    </li>
  ));

  return (
    <header lang={english ? "en" : "es"} className="sticky top-0 z-40 border-b border-ink/10 bg-white/95 backdrop-blur-xl print:hidden">
      <Container as="nav" size="wide" className="flex min-h-16 items-center justify-between gap-4">
        <NextLink href={english ? "/en" : "/"} className="inline-flex min-h-11 min-w-11 shrink-0 items-center" aria-label={english ? "NOAM, home" : "NOAM, inicio"}>
          <HeaderLogo />
        </NextLink>

        <div className="flex items-center gap-1">
          <ul className="mr-4 hidden items-center gap-5 lg:flex xl:mr-6 xl:gap-7">{links}</ul>
          <SiteSearchTrigger english={english} />
          <LanguageSwitch compact />
          <details key={pathname} className="relative lg:hidden">
            <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-border bg-panel text-ink marker:content-none">
              <Menu className="h-4 w-4" aria-hidden />
              <span className="sr-only">{english ? "Menu" : "Menú"}</span>
            </summary>
            <ul className="absolute right-0 top-14 max-h-[calc(100dvh-5rem)] w-[min(19rem,calc(100vw-2rem))] divide-y divide-border overflow-y-auto rounded-md border border-border bg-panel p-3 shadow-visual">
              {links}
            </ul>
          </details>
        </div>
      </Container>
    </header>
  );
}
