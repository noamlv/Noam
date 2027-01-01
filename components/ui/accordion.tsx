"use client";

import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionProps {
  items: { title: string; content: React.ReactNode }[];
  className?: string;
}

export function Accordion({ items, className }: AccordionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const id = useId();
  return (
    <div className={cn("border-t border-border text-ink", className)}>
      {items.map((item, index) => {
        const open = activeIndex === index;
        const Icon = open ? Minus : Plus;
        return (
          <div key={item.title} className="border-b border-border">
            <button id={id + "-q" + index} type="button" onClick={() => setActiveIndex(open ? null : index)}
              aria-expanded={open} aria-controls={id + "-a" + index}
              className="flex min-h-14 w-full items-center justify-between gap-6 py-5 text-left text-base font-medium tracking-tight hover:text-rust sm:py-6 sm:text-xl">
              {item.title}<Icon aria-hidden size={21} strokeWidth={1.5} className="shrink-0" />
            </button>
            <div hidden={!open} id={id + "-a" + index} role="region" aria-labelledby={id + "-q" + index}
              className="max-w-[66ch] pb-6 pr-6 text-base leading-relaxed text-ink/80">
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
