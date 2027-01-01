"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { readPreference, savePreference, useConsentValue } from "@/components/analytics/browser-consent";
import { decodeConsent } from "@/lib/consent";
import { homeHeroes } from "@/lib/home-heroes";

const storageKey = "noam_hero_index";

export function RotatingHomeHero() {
  const [index, setIndex] = useState(0);

  const personal = decodeConsent(useConsentValue() ?? undefined)?.preferences;
  useEffect(() => {
    if (!personal) return;
    const stored = Number.parseInt(readPreference(storageKey) ?? "0", 10);
    const current = stored >= 0 && stored < homeHeroes.length ? stored : 0;
    setIndex(current);
    savePreference(storageKey, String((current + 1) % homeHeroes.length));
  }, [personal]);

  const hero = homeHeroes[index];
  return <Image src={hero.src} alt={hero.alt} width={1672} height={941} className="aspect-[1.35/1] w-full object-cover sm:aspect-[1.8/1] lg:aspect-[2.25/1]" priority sizes="(max-width: 768px) 100vw, 1160px" />;
}
