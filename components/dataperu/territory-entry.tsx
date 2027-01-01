"use client";

import NextLink from "next/link";
import { useEffect, useState } from "react";
import { readPreference, savePreference } from "@/components/analytics/browser-consent";
import { peruTerritories } from "@/lib/peru-territories";

const preferenceKey = "noam_territory";

export function TerritoryEntry() {
  const [selectedCode, setSelectedCode] = useState("");

  useEffect(() => {
    const stored = readPreference(preferenceKey);
    if (peruTerritories.some((territory) => territory.code === stored)) setSelectedCode(stored ?? "");
  }, []);

  function selectTerritory(code: string) {
    setSelectedCode(code);
    savePreference(preferenceKey, code);
  }

  const selected = peruTerritories.find((territory) => territory.code === selectedCode);

  return (
    <div className="rounded-[1.25rem] border border-ink/12 bg-white p-6 shadow-subtle md:p-8">
      <h2 className="text-3xl font-medium leading-[1.08] tracking-[-0.045em] text-ink">
        Tu departamento
      </h2>
      <p className="mt-4 text-sm leading-6 text-ink/64">
        Consulta los problemas prioritarios y a quiénes afectan.
      </p>

      <label htmlFor="home-territory" className="sr-only">
        Departamento
      </label>
      <select
        id="home-territory"
        value={selectedCode}
        onChange={(event) => selectTerritory(event.target.value)}
        className="mt-6 min-h-12 w-full rounded-sm border border-border bg-canvas px-4 text-sm text-ink outline-none transition-colors focus:border-rust focus:ring-2 focus:ring-rust/15"
      >
        <option value="">Seleccionar departamento</option>
        {peruTerritories.map((territory) => (
          <option key={territory.code} value={territory.code}>{territory.name}</option>
        ))}
      </select>

      <div className="mt-5 flex flex-wrap items-center gap-5">
        {selected && (
          <NextLink
            href={`/dataperu/departamentos/${selected.code}`}
            data-analytics-event="product_open"
            data-analytics-target={`home:territory:${selected.code}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-white transition-all hover:-translate-y-px hover:bg-[#20372f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust"
          >
            Explorar {selected.name}
          </NextLink>
        )}
        <NextLink href="/dataperu/departamentos" className="text-sm font-medium text-ink underline underline-offset-4 transition-colors hover:text-ink">
          Ver todos los departamentos
        </NextLink>
      </div>
    </div>
  );
}
