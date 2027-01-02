"use client";

import { PanelRight, ArrowUpRight, X } from "lucide-react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore, useId } from "react";
import { NoamLogo } from "@/components/brand/NoamLogo";
import { LanguageSwitch } from "@/components/layout/language-switch";
import { SiteSearchTrigger } from "@/components/search/site-search-trigger";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";
import { siteLanguage } from "@/lib/site-languages";

const primaryNav = siteConfig.nav.filter((item) => item.href !== "/");

function subscribeToScroll(notify: () => void) {
  window.addEventListener("scroll", notify, { passive: true });
  return () => window.removeEventListener("scroll", notify);
}

function HeaderLogo() {
  const scrolled = useSyncExternalStore(subscribeToScroll, () => window.scrollY >= 64, () => false);
  return <NoamLogo variant="navigation" className={scrolled ? "noam-brand-nav--scrolled" : ""} aria-hidden="true" />;
}


const tools = [
  ["/products", "Todas las herramientas", "All tools (Spanish)"],
  ["/dataperu/municipios", "Perfiles municipales", "Municipal profiles (Spanish)"],
  ["/dataperu/inversiones", "Proyectos de inversión", "Investment projects (Spanish)"],
  ["/dataperu/analisis", "Análisis por tema", "Research by topic (Spanish)"]
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const language = siteLanguage(pathname);
  const english = language.id === "en";
  const menu = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const label = english ? "Menu" : "Menú";
  useEffect(() => {
    document.documentElement.lang = language.idioma;
    menu.current?.close();
  }, [language, pathname]);

  const links = (full: boolean) => primaryNav.map((item) => (
    <li key={item.href}>
      <NextLink
        href={english ? item.hrefEn : item.href}
        hrefLang={english ? "en" : "es"}
        data-analytics-event={full ? "cta_click" : undefined}
        data-analytics-target={full ? `menu:section:${item.href.slice(1)}` : undefined}
        aria-current={pathname === item.href ? "page" : undefined}
        className={full
          ? "flex min-h-11 w-fit items-center py-1 text-lg font-medium leading-snug tracking-tight hover:text-rust focus-visible:text-rust aria-[current=page]:text-rust md:min-h-12 lg:text-xl"
          : "block whitespace-nowrap py-3 text-sm font-[580] hover:text-rust"}
      >
        {english ? item.labelEn : item.label}
      </NextLink>
    </li>
  ));
  const home = language.ruta;
  const homeLabel = english ? "Noam, home" : "Noam, inicio";
  return (
    <header lang={language.idioma} className="sticky top-0 z-40 bg-white print:hidden">
      <Container as="nav" size="wide" className="noam-cover-width flex min-h-16 items-center justify-between gap-4 lg:min-h-[76px]">
        <NextLink href={home} className="inline-flex min-h-11 min-w-11 shrink-0 items-center" aria-label={homeLabel}>
          <HeaderLogo />
        </NextLink>
        <div className="flex items-center gap-1">
          <ul className="mr-4 hidden items-center gap-5 lg:flex xl:mr-6 xl:gap-7">{links(false)}</ul>
          <SiteSearchTrigger english={english} />
          <button ref={trigger} type="button" data-analytics-event="cta_click" data-analytics-target="menu:open" aria-label={label} aria-controls={id} aria-haspopup="dialog"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-panel"
            onClick={() => {
              const dialog = menu.current;
              const close = closeButton.current;
              if (!dialog || dialog.open || !close) return;
              // Set the initial target only when opening, never during page load.
              close.autofocus = true;
              dialog.showModal();
              dialog.scrollTop = 0;
              if (document.activeElement !== close) close.focus({ preventScroll: true });
            }}>
            <PanelRight size={18} strokeWidth={1.6} aria-hidden />
          </button>
        </div>
      </Container>
      <dialog ref={menu} id={id} aria-label={label} data-site-menu
        onClose={() => trigger.current?.focus({preventScroll:true})}
        onClickCapture={event => { if (event.target instanceof Element && event.target.closest("a:not([aria-haspopup])")) menu.current?.close(); }}
        className="fixed inset-0 m-0 h-[100dvh] max-h-none w-full max-w-none overflow-y-auto overscroll-contain border-0 bg-white p-0 text-ink backdrop:bg-white">
        <div className="sticky top-0 z-10 bg-white">
          <div className="noam-cover-width flex min-h-16 items-center justify-between pt-[env(safe-area-inset-top)] lg:min-h-[76px]">
            <NextLink href={home} aria-label={homeLabel} className="flex min-h-11 items-center"><NoamLogo variant="navigation" aria-hidden="true" /></NextLink>
            <div className="flex items-center gap-1">
              <SiteSearchTrigger english={english} />
              <button ref={closeButton} type="button" aria-label={english ? "Close menu" : "Cerrar menú"} onClick={() => menu.current?.close()}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-panel">
                <X size={22} strokeWidth={1.6} aria-hidden />
              </button>
            </div>
          </div>
        </div>
        <nav aria-label={label} className="noam-cover-width grid gap-y-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-5 md:grid-cols-2 md:gap-x-[10%] md:gap-y-10 md:pt-[6vh]">
          <div className="border-t border-border pt-4 md:pt-5">
            <h2 className="mb-2 text-sm font-medium text-muted md:mb-4">{english ? "Explore" : "Explorar"}</h2>
            <ul className="grid grid-cols-2 gap-x-3 md:grid-cols-1">{links(true)}</ul>
          </div>
          <div className="border-t border-border pt-4 md:pt-5">
            <h2 className="mb-2 text-sm font-medium text-muted md:mb-4">{english ? "Products" : "Productos"}</h2>
            {tools.map(([href, es, en]) => <NextLink key={href} href={href} prefetch={false} hrefLang="es"
              data-analytics-event="cta_click" data-analytics-target={`menu:product:${href.slice(1)}`}
              className="flex min-h-11 items-center justify-between gap-3 py-1 text-base font-medium tracking-tight hover:text-rust md:min-h-12 lg:text-lg">
              {english ? en : es}<ArrowUpRight aria-hidden className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            </NextLink>)}
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-border pt-5 md:col-span-2">
            <NextLink className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-sm text-white" href="/contact" hrefLang="es">
              {english ? "Contact (Spanish)" : "Contáctanos"}
            </NextLink>
            <div className="ml-auto"><LanguageSwitch menu /></div>
          </div>
        </nav>
      </dialog>
    </header>
  );
}
