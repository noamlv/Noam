"use client";

import { useId, useRef, useState, type MouseEvent } from "react";
import { siteInterface } from "@/lib/site-interface";
import type { SiteLanguage } from "@/lib/site-languages";
import NextLink from "next/link";
import dynamic from "next/dynamic";
import { Search } from "lucide-react";

const SiteSearchDialog = dynamic(() => import("./site-search-dialog").then((module) => module.SiteSearchDialog));

export function SiteSearchTrigger({ language }: { language: SiteLanguage }) {
  const id = useId();
  const trigger = useRef<HTMLAnchorElement>(null);
  const [open, setOpen] = useState(false);

  function show(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setOpen(true);
  }

  return (
    <>
      <NextLink prefetch={false} ref={trigger} href="/buscar" onClick={show} aria-haspopup="dialog" aria-controls={open ? id : undefined}
        data-analytics-event="cta_click" data-analytics-target="search:open"
        aria-label={siteInterface(language).t.n11}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink lg:text-muted transition-colors hover:bg-panel hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust lg:h-10 lg:w-10">
        <Search size={16} strokeWidth={1.6} aria-hidden />
      </NextLink>
      {open ? <SiteSearchDialog id={id} language={language} onClose={() => {
        setOpen(false);
        trigger.current?.focus({ preventScroll: true });
      }} /> : null}
    </>
  );
}
