"use client";

import { Info, X } from "lucide-react";
import NextLink from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { useConsentValue } from "@/components/analytics/browser-consent";
import { decodeConsent } from "@/lib/consent";
import { firstHighlight, limaDay, selectHighlights, type Highlight } from "@/lib/home-highlights";
import { HighlightArt } from "./highlight-art";

// Only the current document. No persistent flag, tracker or additional cookie.
let dismissed = false;
const listeners = new Set<() => void>();
function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => { listeners.delete(notify); };
}
function dismiss() {
  dismissed = true;
  listeners.forEach(notify => notify());
}

type Props = {
  items: Highlight[];
  locale: string;
  buildDay: string;
  labels: Record<"heading" | "hide" | "read" | "spanish", string>;
};

export function HighlightCard({ items: published, locale, labels, buildDay }: Props) {
  const card = useRef<HTMLElement>(null);
  const id = useId();
  const consent = useConsentValue();
  const ready = Boolean(decodeConsent(consent ?? undefined));
  const closed = useSyncExternalStore(subscribe, () => dismissed, () => false);
  const [visitDay] = useState(() => limaDay());
  const day = consent === null ? buildDay : visitDay;
  const items = day > buildDay ? selectHighlights(published, day) : published;
  const item = items[firstHighlight(items, day)];

  useEffect(() => {
    const box = card.current;
    if (!box || closed || !ready) return;

    // Keep the mobile introduction and the current keyboard target accessible.
    const intro = document.querySelector('[data-analytics-target="home:meeting"]');
    let frame = 0;
    function place() {
      if (!box) return;
      const panel = box.getBoundingClientRect();
      const hero = intro?.getBoundingClientRect();
      const focus = document.activeElement;
      const target = focus instanceof HTMLElement && focus !== document.body && !box.contains(focus)
        ? focus.getBoundingClientRect() : undefined;
      const blocked = Boolean(
        (hero && (hero.right > panel.left || window.innerWidth < 700) && hero.bottom + 8 > panel.top) ||
        (target && target.bottom > panel.top && target.right > panel.left && target.top < panel.bottom)
      );
      box.toggleAttribute("data-parked", blocked && !box.contains(focus));
    }
    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(place);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(box);
    if (intro) observer.observe(intro);
    place();
    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    document.addEventListener("focusin", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule);
      document.removeEventListener("focusin", schedule);
    };
  }, [ready, closed]);

  if (closed || !item) return null;

  function close(returnFocus: boolean) {
    dismiss();
    if (returnFocus) requestAnimationFrame(() => {
      const target = document.querySelector<HTMLElement>('[data-analytics-target="navigator:toggle"]')
        ?? document.querySelector<HTMLElement>('[data-analytics-target="menu:open"]');
      target?.focus({ preventScroll: true });
    });
  }

  return (
    <aside ref={card} data-floating-news hidden={!ready} lang={locale} aria-labelledby={id}
      onKeyDown={event => {
        if (event.key === "Escape") {
          event.preventDefault();
          close(true);
        }
      }}
      className="fixed bottom-[max(.75rem,env(safe-area-inset-bottom))] right-3 z-[45] max-h-[min(70dvh,23rem)] w-[calc(100vw-1.5rem)] min-[450px]:w-[22rem] overflow-y-auto overscroll-contain rounded-2xl border border-ink/10 bg-white px-4 pb-4 text-ink shadow-[0_6px_32px_#0b211e24,0_2px_6px_#0b211e0c] [overflow-wrap:anywhere] sm:bottom-5 sm:right-5 print:hidden">
      <div className="flex min-h-11 items-center justify-between gap-2">
        <h2 id={id} className="flex items-center gap-1.5 text-xs font-medium text-muted">
          <Info size={14} strokeWidth={1.7} aria-hidden />{labels.heading}
        </h2>
        <button type="button" aria-label={labels.hide} onClick={event => close(event.detail === 0)}
          className="-mr-3 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted hover:text-ink focus-visible:outline-rust">
          <span className="rounded-full bg-panel p-1.5"><X size={15} aria-hidden /></span>
        </button>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_28%] gap-3">
        <div className="flex min-w-0 flex-col items-start justify-between gap-3">
          <h3 id={id + "-title"} lang={item.originalSpanish ? "es" : undefined}
            className="text-balance text-[17px] font-semibold leading-[1.22] tracking-[-.03em]">
            {item.title}
          </h3>
          <NextLink aria-describedby={id + "-title"} href={item.href} hrefLang="es" prefetch={false}
            onClick={dismiss} onAuxClick={event => { if (event.button === 1) dismiss(); }}
            data-analytics-event="cta_click" data-analytics-target={`home:highlights:${item.href}`}
            className="inline-flex min-h-11 max-w-full items-center rounded-full bg-ink px-3.5 py-2 text-[13px] font-medium leading-snug text-white hover:bg-rust">
            {item.action ?? labels.read}{locale !== "es" && " · " + labels.spanish}
          </NextLink>
        </div>
        <div className="relative min-h-[96px] overflow-hidden rounded-[10px]">
          <HighlightArt art={item.art} />
        </div>
      </div>
    </aside>
  );
}
