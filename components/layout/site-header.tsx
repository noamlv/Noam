"use client";

import { PanelRight, X } from "lucide-react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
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
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    document.documentElement.lang = english ? "en" : "es";
  }, [english]);

  useEffect(() => {
    function dismiss(event: Event) {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) menu.current.open = false;
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape" || !menu.current?.open) return;
      menu.current.open = false;
      menu.current.querySelector("summary")?.focus();
    }
    const desktop = window.matchMedia("(min-width: 1024px)");
    function closeOnResize() {
      if (desktop.matches && menu.current) menu.current.open = false;
    }
    desktop.addEventListener("change", closeOnResize);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      desktop.removeEventListener("change", closeOnResize);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  const links = primaryNav.map((item) => (
    <li key={item.href}>
      <NextLink
        href={english ? item.hrefEn : item.href}
        hrefLang={english ? "en" : "es"}
        aria-current={pathname === item.href ? "page" : undefined}
        className="block px-3 py-3 text-sm font-medium text-ink transition-colors lg:whitespace-nowrap lg:px-0 lg:font-[580] lg:hover:text-rust"
      >
        {english ? item.labelEn : item.label}
      </NextLink>
    </li>
  ));

  return (
    <header lang={english ? "en" : "es"} className="sticky top-0 z-40 has-[details[open]]:z-[60] bg-white/95 backdrop-blur-xl print:hidden">
      <Container as="nav" size="wide" className="noam-cover-width flex min-h-16 items-center justify-between gap-4 lg:min-h-[76px]">
        <NextLink href={english ? "/en" : "/"} className="inline-flex min-h-11 min-w-11 shrink-0 items-center" aria-label={english ? "Noam, home" : "Noam, inicio"}>
          <HeaderLogo />
        </NextLink>

        <div className="flex items-center gap-1">
          <ul className="mr-4 hidden items-center gap-5 lg:flex xl:mr-6 xl:gap-7">{links}</ul>
          <SiteSearchTrigger english={english} />
          <div className="hidden lg:block"><LanguageSwitch compact /></div>
          <details
            ref={menu}
            key={pathname}
            className="group relative lg:hidden"
            onClickCapture={(event) => {
              if (event.target instanceof Element && event.target.closest("a")) event.currentTarget.open = false;
            }}
          >
            <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center text-ink marker:content-none [&::-webkit-details-marker]:hidden">
              <PanelRight size={17} strokeWidth={1.6} className="group-open:hidden" aria-hidden />
              <X size={18} strokeWidth={1.6} className="hidden group-open:block" aria-hidden />
              <span className="sr-only">{english ? "Menu" : "Menú"}</span>
            </summary>
            <ul className="absolute right-0 top-14 max-h-[calc(100dvh-5rem)] w-[min(19rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain rounded-2xl bg-white p-3 shadow-visual border border-border">
              {links}
              <li className="mt-1 border-t border-border pt-1"><LanguageSwitch menu /></li>
            </ul>
          </details>
        </div>
      </Container>
    </header>
  );
}
