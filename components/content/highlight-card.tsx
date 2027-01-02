"use client";

import { ArrowLeft, ArrowRight, Info, Plus, X } from "lucide-react";
import NextLink from "next/link";
import { useId, useState, useSyncExternalStore } from "react";
import { firstHighlight, isRecent, limaDay, selectHighlights, type Highlight } from "@/lib/home-highlights";
import { HighlightArt } from "./highlight-art";

const subscribe = () => () => {};
const control = "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-black/5";

function status(item: Highlight, day: string, english: boolean) {
  if (!item.date) return english ? "Explore" : "Para explorar";
  if (!isRecent(item.date, day)) return english ? "From the archive" : "Del archivo";
  if (item.updated) return english ? "Updated" : "Actualización";
  return english ? "New publication" : "Nueva publicación";
}

type Props = { items: Highlight[]; english: boolean; buildDay: string };

export function HighlightCard({ items: published, english, buildDay }: Props) {
  // Reconcile cached HTML with the visit day without timers or browser storage.
  const [visitDay] = useState(() => limaDay());
  const day = useSyncExternalStore(subscribe, () => visitDay, () => buildDay);
  const items = day > buildDay ? selectHighlights(published, day) : published;
  const [open, setOpen] = useState(true);
  const [position, setPosition] = useState(0);
  const id = useId();
  const index = (firstHighlight(items, day) + position) % items.length;
  const item = items[index];
  const date = item.date && new Intl.DateTimeFormat(english ? "en-US" : "es-PE", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC"
  }).format(new Date(item.date));
  const move = (by: number) => setPosition(value => (value + items.length + by) % items.length);
  const action = item.action ?? (english ? "Read" : "Leer más");
  return (
    <section className="noam-cover-width my-6 md:my-9" aria-labelledby={id}>
      <div className="rounded-[1.4rem] border border-border bg-[#f9faf7] px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-14 flex-wrap items-center justify-between md:min-h-16">
          <h2 id={id} className="flex items-center gap-2 text-sm font-semibold">
            <Info className="hidden min-[350px]:block" size={17} strokeWidth={1.7} aria-hidden />
            {english ? "What’s new" : "Novedades"}
          </h2>
          {open && items.length > 1 && <div className="ml-auto flex items-center pr-0.5 sm:pr-2">
            <button type="button" className={control} aria-label={english ? "Previous highlight" : "Novedad anterior"} onClick={() => move(-1)}>
              <ArrowLeft size={18} strokeWidth={1.6} aria-hidden />
            </button>
            <span aria-hidden="true" className="whitespace-nowrap text-xs tabular-nums text-muted">{position + 1} / {items.length}</span>
            <button type="button" className={control} aria-label={english ? "Next highlight" : "Novedad siguiente"} onClick={() => move(1)}>
              <ArrowRight size={18} strokeWidth={1.6} aria-hidden />
            </button>
          </div>}
          <button type="button" className={`${control} -mr-3 ml-0.5`} aria-expanded={open} aria-controls={id + "-body"}
            aria-label={open ? (english ? "Hide highlights" : "Ocultar novedades") : (english ? "Show highlights" : "Ver novedades")}
            onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden size={18} /> : <Plus aria-hidden size={18} />}
          </button>
        </div>
        <div id={id + "-body"} hidden={!open}>
          <div className="grid items-center gap-x-8 gap-y-5 pb-5 md:grid-cols-[1.25fr_1fr] md:pb-7 lg:gap-x-14 lg:pb-8">
            <div className="relative h-28 overflow-hidden rounded-xl sm:h-40 md:col-start-2 md:row-start-1 md:h-full md:min-h-[215px]">
              <HighlightArt art={item.art} />
            </div>
            <div className="min-w-0 md:col-start-1 md:row-start-1">
              <div aria-live="polite" aria-atomic="true">
                <span className="sr-only">{english
                  ? `Highlight ${position + 1} of ${items.length}. `
                  : `Novedad ${position + 1} de ${items.length}. `}</span>
                <p className="text-xs font-medium text-muted">
                  {status(item, day, english)}
                  {date && <time dateTime={item.date}> · {date}</time>}
                </p>
                <div lang={item.originalSpanish ? "es" : undefined}>
                  <h3 id={id + "-title"} className="mt-2 text-balance text-2xl font-semibold leading-[1.15] tracking-[-.04em] md:text-[clamp(26px,2.35vw,36px)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-[55ch] text-pretty text-[15px] leading-6 text-muted">{item.description}</p>
                </div>
              </div>
              <div className="mt-5">
                <NextLink aria-describedby={id + "-title"} href={item.href} hrefLang="es" prefetch={false}
                  data-analytics-event="cta_click" data-analytics-target={`home:highlights:${item.href}`}
                  className="inline-flex min-h-11 items-center rounded-full bg-ink px-4 py-2 text-sm font-medium text-white hover:bg-rust">
                  {action}{english && " in Spanish"}
                </NextLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
