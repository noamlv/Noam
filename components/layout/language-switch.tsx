"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { Check, ChevronDown, Globe2 } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import { sectionOf, siteLanguage, siteLanguages, translatedPath } from "@/lib/site-languages";

const labels: Record<string, string> = {
  es: "Idioma", qu: "Simi", en: "Language", fr: "Langue", "zh-Hans": "语言", ko: "언어"
};

export function LanguageSwitch({ compact = false, menu = false }: { compact?: boolean; menu?: boolean }) {
  const pathname = usePathname();
  const active = siteLanguage(pathname);
  const lang = active.id;
  const label = labels[lang] ?? "Idioma";
  const caption = compact && (lang === "en" || lang === "es") ? lang.toUpperCase() : active.etiqueta;
  const ref = useRef<HTMLDetailsElement>(null);
  const id = useId();
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    element.open = false;
    const hide = (event: Event) => {
      if (!element.open || !(event.target instanceof Node) || element.contains(event.target)) return;
      // WebKit can focus the parent dialog between tapping a link and dispatching its click.
      if (event.type === "focusin" && event.target.contains(element)) return;
      element.open = false;
    };
    document.addEventListener("pointerdown", hide);
    document.addEventListener("focusin", hide);
    return () => {
      document.removeEventListener("pointerdown", hide);
      document.removeEventListener("focusin", hide);
    };
  }, [pathname]);
  return (
    <details ref={ref} className="group relative text-sm"
      onKeyDown={event => {
        if (event.key !== "Escape" || !ref.current?.open) return;
        event.preventDefault();
        event.stopPropagation();
        ref.current.open = false;
        ref.current.querySelector("summary")?.focus();
      }}>
      <summary aria-label={label + ", " + active.etiqueta} aria-controls={id}
        className="inline-flex min-h-11 min-w-11 cursor-pointer list-none items-center justify-center gap-1.5 px-1 font-medium marker:content-none [&::-webkit-details-marker]:hidden">
        <Globe2 size={16} strokeWidth={1.6} aria-hidden />
        <span lang={active.idioma}>{caption}</span>
        <ChevronDown size={14} className="group-open:rotate-180" aria-hidden />
      </summary>
      <div id={id} className={`absolute z-20 max-h-[min(22rem,64dvh)] w-48 max-w-[calc(100vw-2rem)] overflow-y-auto overscroll-contain rounded-2xl border border-border bg-white p-1.5 text-ink shadow-visual ${compact ? "right-0 top-full" : menu ? "bottom-full right-0" : "bottom-full left-1/2 -translate-x-1/2"}`}>
        {siteLanguages.map(language => language.id === lang ? (
          <span className="flex min-h-11 items-center justify-between rounded-xl bg-panel px-3" key={language.id} lang={language.idioma} aria-current="true">
            {language.etiqueta}<Check aria-hidden size={16}/>
          </span>
        ) : <NextLink key={language.id} href={translatedPath(sectionOf(pathname) === undefined ? "/" : pathname, language)}
          prefetch={false} lang={language.idioma} hrefLang={language.idioma}
          className="flex min-h-11 items-center rounded-xl px-3 hover:bg-panel"
          onClick={() => { if (ref.current) ref.current.open = false; }}>
          {language.etiqueta}
        </NextLink>)}
      </div>
    </details>
  );
}
