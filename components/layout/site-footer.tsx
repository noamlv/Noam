"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { CookieSettings } from "@/components/analytics/cookie-settings";
import { usePathname } from "next/navigation";
import NextLink from "next/link";
import { NoamLogo } from "@/components/brand/NoamLogo";
import { LanguageSwitch } from "@/components/layout/language-switch";
import { WhatsAppLink } from "@/components/commercial/whatsapp-link";
import { siteConfig } from "@/lib/site-config";
import { sectionOf, siteLanguage } from "@/lib/site-languages";
import { Container } from "@/components/ui/container";
import { siteInterface } from "@/lib/site-interface";

export function SiteFooter({ measurement }: { measurement: boolean }) {
  const footer = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = footer.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute("data-footer-visible", entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const pathname = usePathname();
  const language = siteLanguage(pathname);
  const { t, favorites, newTab, peru, nav, link } = siteInterface(language);
  const hasSignup = sectionOf(pathname) === "evidence" || /^\/(newsletter|brief|evidence)(\/|$)/.test(pathname);
  const policies = [link("/mapa-del-sitio", t.n24), link("/privacy", t.n25), link("/terms", t.n26)];
  const columns = [
    { title: t.p9, links: nav },
    { title: t.n19, links: [
      link("/dataperu/analisis", t.h11), link("/cases", t.e86), link("/insights", t.n21),
      link("/resources", t.e71), link("/transparency", t.n23)
    ] }
  ];

  return (
    <footer ref={footer} lang={language.idioma} className="mt-24 [overflow-wrap:anywhere] bg-[var(--noam-ink)] text-white print:hidden [&_a:focus-visible]:outline-white [&_details_a:focus-visible]:outline-ink [&_dialog_a:focus-visible]:outline-ink">
      <Container className="pb-[max(6rem,calc(var(--notice-height,0px)+1rem))] pt-12 md:pt-16">
        {!hasSignup && <div className="flex flex-col gap-6 border-b border-white/15 pb-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-medium tracking-tight md:text-3xl">
              {t.e98}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/70">
              {t.n28}
            </p>
          </div>
          <NextLink href="/newsletter" hrefLang="es" prefetch={false} data-analytics-event="cta_click" data-analytics-target="footer:newsletter"
            className="inline-flex min-h-11 w-fit max-w-full items-center md:max-w-[40%] md:shrink-0 rounded-full bg-white px-6 text-sm font-medium text-ink transition-colors hover:bg-white/90">
            {t.n29}{language.id !== "es" && " (ES)"}
          </NextLink>
        </div>}

        <div className="grid grid-cols-2 gap-8 border-b border-white/15 py-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <NextLink href={link("/contact", t.n17).href} prefetch={false}
              data-analytics-event="cta_click" data-analytics-target="footer:contact"
              className="text-xl font-medium tracking-tight underline decoration-white/35 underline-offset-4 hover:decoration-white">
              {t.n17}
            </NextLink>
            <a href={`mailto:${siteConfig.email}`} data-analytics-event="cta_click" data-analytics-target="footer:email"
              className="mt-5 block w-fit text-sm text-white/75 hover:text-white">{siteConfig.email}</a>
            <WhatsAppLink context="un servicio de Noam" analyticsTarget="footer:whatsapp" className="mt-3 flex w-fit items-center gap-2 text-sm text-white/75 hover:text-white">
              {siteConfig.phone}
            </WhatsAppLink>
            <a href="https://www.google.com/preferences/favorites?q=noam.pe" target="_blank" rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-12 max-w-full items-center rounded-full bg-black pr-5 text-sm text-white hover:underline">
              <Image src="/google-g.png" width={48} height={48} alt="" className="h-12 w-12 shrink-0" />
              <span>{favorites}<span className="sr-only"> · Google ({newTab})</span></span>
            </a>
            <div className="mt-6 w-fit border-t border-white/15 pt-4">
              <p className="text-sm font-medium">Noam López Villanes</p>
              <div className="flex flex-wrap items-center gap-x-5 text-sm text-white/75">
                <a href={siteConfig.social.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center hover:text-white">
                  LinkedIn<span className="sr-only"> · Noam López Villanes</span>
                </a>
                <a href={siteConfig.social.github} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center hover:text-white">
                  GitHub<span className="sr-only"> · Noam López Villanes</span>
                </a>
              </div>
            </div>
          </div>
          {columns.map(({ title, links }) => (
            <div key={title}>
              <h3 className="mb-4 text-sm font-medium">{title}</h3>
              <ul className="space-y-3">
                {links.map(item => (
                  <li key={item.href}>
                    <NextLink href={item.href} hrefLang={item.hrefLang} title={item.title} prefetch={false}
                      className="text-sm text-white/70 hover:text-white">
                      {item.label}
                    </NextLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-6 text-xs text-white/75">
          <div className="flex items-center gap-2.5">
            <NextLink href={language.ruta} aria-label={"Noam, " + t.n0} className="inline-flex min-h-11 items-center">
              <NoamLogo className="noam-logo--footer" aria-hidden="true" />
            </NextLink>
            <span>© 2026–2027 · Lima, {peru}</span>
          </div>
          <div className="grid w-full grid-cols-2 items-center justify-items-start gap-x-4 text-left sm:flex sm:w-auto sm:flex-wrap sm:gap-x-5 md:ml-auto [&>button:focus-visible]:outline-white">
            <CookieSettings measurement={measurement} />
            {policies.map(item => (
              <NextLink key={item.href} href={item.href} hrefLang={item.hrefLang} title={item.title} prefetch={false} className="inline-flex min-h-11 items-center hover:text-white">
                {item.label}
              </NextLink>
            ))}
          </div>
          <div className="ml-auto text-white lg:ml-0 [&_summary:focus-visible]:outline-white"><LanguageSwitch menu /></div>
        </div>
      </Container>
    </footer>
  );
}
