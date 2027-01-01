"use client";

import { CookieSettings } from "@/components/analytics/cookie-settings";
import { usePathname } from "next/navigation";
import NextLink from "next/link";
import { NoamLogo } from "@/components/brand/NoamLogo";
import { LanguageSwitch } from "@/components/layout/language-switch";
import { WhatsAppLink } from "@/components/commercial/whatsapp-link";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/container";

const explore = siteConfig.nav.filter((item) => item.href !== "/");

const resources = [
  { label: "Análisis por tema", labelEn: "Research", href: "/dataperu/analisis", hrefEn: "/en#topics" },
  { label: "Casos", labelEn: "Public tools", href: "/cases", hrefEn: "/en#evidence" },
  { label: "Publicaciones", labelEn: "Publications (Spanish)", href: "/insights", hrefEn: "/insights" },
  { label: "Recursos y datos abiertos", labelEn: "Open data (Spanish)", href: "/resources", hrefEn: "/resources" },
  { label: "Transparencia", labelEn: "Transparency (Spanish)", href: "/transparency", hrefEn: "/transparency" }
];

const policies = [
  { label: "Mapa del sitio", labelEn: "Site map", href: "/mapa-del-sitio" },
  { label: "Privacidad", labelEn: "Privacy", href: "/privacy" },
  { label: "Términos", labelEn: "Terms", href: "/terms" }
];

export function SiteFooter({ measurement }: { measurement: boolean }) {
  const pathname = usePathname();
  const english = pathname === "/en";
  const hasSignup = /^\/(newsletter|brief|evidence)(\/|$)/.test(pathname);
  const columns = [
    { title: english ? "Explore" : "Explorar", links: explore },
    { title: english ? "Resources" : "Recursos", links: resources }
  ];

  return (
    <footer lang={english ? "en" : "es"} className="mt-24 bg-[var(--noam-ink)] text-white print:hidden">
      <Container className="pb-[max(6rem,calc(var(--notice-height,0px)+1rem))] pt-12 md:pt-16">
        {!hasSignup && <div className="flex flex-col gap-6 border-b border-white/15 pb-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-medium tracking-tight md:text-3xl">
              {english ? "Join our community" : "Sé parte de nuestra comunidad"}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/70">
              {english ? "Get a short analysis of Peru and a practical tool in Spanish, at most once a week." : "Recibe un análisis sobre el Perú y una herramienta práctica. Como máximo, un correo por semana."}
            </p>
          </div>
          <NextLink href="/newsletter" hrefLang="es" prefetch={false} data-analytics-event="cta_click" data-analytics-target="footer:newsletter"
            className="inline-flex min-h-11 w-fit items-center rounded-full bg-white px-6 text-sm font-medium text-ink transition-colors hover:bg-white/90">
            {english ? "Subscribe (Spanish)" : "Quiero suscribirme"}
          </NextLink>
        </div>}

        <div className="grid grid-cols-2 gap-8 border-b border-white/15 py-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <NextLink href={english ? `mailto:${siteConfig.email}` : "/contact"} prefetch={false}
              data-analytics-event="cta_click" data-analytics-target="footer:contact"
              className="text-xl font-medium tracking-tight underline decoration-white/35 underline-offset-4 hover:decoration-white">
              {english ? "Contact us" : "Contáctanos"}
            </NextLink>
            <a href={`mailto:${siteConfig.email}`} data-analytics-event="cta_click" data-analytics-target="footer:email"
              className="mt-5 block w-fit text-sm text-white/75 hover:text-white">{siteConfig.email}</a>
            <WhatsAppLink context="un servicio de Noam" analyticsTarget="footer:whatsapp" className="mt-3 flex w-fit items-center gap-2 text-sm text-white/75 hover:text-white">
              {siteConfig.phone}
            </WhatsAppLink>
          </div>
          {columns.map(({ title, links }) => (
            <div key={title}>
              <h3 className="mb-4 text-sm font-medium">{title}</h3>
              <ul className="space-y-3">
                {links.map(item => (
                  <li key={item.href}>
                    <NextLink href={english ? item.hrefEn : item.href} prefetch={false}
                      className="text-sm text-white/70 hover:text-white">
                      {english ? item.labelEn : item.label}
                    </NextLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-5 pt-7 text-xs text-white/65 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-0">
            <NextLink href={english ? "/en" : "/"} aria-label={english ? "Noam, home" : "Noam, inicio"} className="inline-flex min-h-11 items-center">
              <NoamLogo className="noam-logo--footer" aria-hidden="true" />
            </NextLink>
            <span>© 2026–2027 · Lima, {english ? "Peru" : "Perú"}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href={siteConfig.social.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn</a>
            <a href={siteConfig.social.github} target="_blank" rel="noreferrer" className="hover:text-white">GitHub</a>
            <LanguageSwitch />
            <CookieSettings measurement={measurement} />
            {policies.map(item => (
              <NextLink key={item.href} href={item.href} hrefLang="es" prefetch={false} className="hover:text-white">
                {english ? item.labelEn : item.label}
              </NextLink>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
