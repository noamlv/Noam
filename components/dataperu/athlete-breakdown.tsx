"use client";

import { useState } from "react";
import type { AnalysisGroup } from "@/lib/analysis-library";

const number = new Intl.NumberFormat("es-PE", { maximumFractionDigits: 2 });
const percent = new Intl.NumberFormat("es-PE", { style: "percent", maximumFractionDigits: 1 });
const measures = [
  { key: "value", label: "Monto reportado" },
  { key: "records", label: "Registros" },
  { key: "mean", label: "Promedio por registro" }
] as const;

export function AthleteBreakdown({ groups, label, accent }: { groups: AnalysisGroup[]; label: string; accent: string }) {
  const [measure, setMeasure] = useState<typeof measures[number]["key"]>("value");
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState("");
  const sorted = groups.map(group => ({ ...group, mean: group.value / group.records }))
    .sort((a, b) => b[measure] - a[measure]);
  const amount = groups.reduce((sum, group) => sum + group.value, 0);
  const records = groups.reduce((sum, group) => sum + group.records, 0);
  const total = measure === "value" ? amount : records;
  const max = sorted[0][measure];
  const shown = expanded ? sorted : sorted.slice(0, 10);

  return <figure className="mt-6 rounded-xl border border-border bg-[#f8faf9] p-4 sm:p-6">
    <figcaption className="text-sm font-semibold">{label}</figcaption>
    <div role="group" aria-label={`Medida de ${label.toLowerCase()}`} className="my-4 flex flex-wrap gap-2">
      {measures.map((option) => <button type="button" key={option.key} aria-pressed={measure === option.key}
        onClick={() => { setMeasure(option.key); setSelected(""); }}
        className={`min-h-10 rounded-full border px-4 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16746d] ${measure === option.key ? "border-[#155950] bg-[#155950] text-white" : "border-border bg-white text-ink"}`}>{option.label}</button>)}
    </div>
    <ol className="border-t border-border pt-2">
      {shown.map((group) => <li key={group.label}>
        <button type="button" className="block w-full rounded-md px-1 py-2.5 text-left hover:bg-black/5 aria-expanded:bg-white" aria-expanded={selected === group.label}
          onClick={() => setSelected(selected === group.label ? "" : group.label)}>
          <span className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
            <span className="underline decoration-black/20 underline-offset-2">{group.label}</span>
            <span className="shrink-0 tabular-nums">{measure !== "records" ? "S/ " : ""}{number.format(group[measure])}
              {measure !== "mean" && <span className="text-xs text-ink/70"> ({percent.format(group[measure] / total)})</span>}
            </span>
          </span>
          <span aria-hidden className="mt-1.5 block h-2 rounded-full bg-[#e9efec]"><span className="block h-full rounded-full" style={{ width: `${group[measure] / max * 100}%`, backgroundColor: accent }} /></span>
        </button>
        {selected === group.label && <p className="mb-3 border-l-2 px-3 py-2 text-sm leading-6" style={{ borderColor: accent }}>
          S/ {number.format(group.value)} en {number.format(group.records)} registros.
          {" "}El promedio fue de S/ {number.format(group.mean)} por registro, frente a S/ {number.format(amount / records)} en el conjunto.
        </p>}
      </li>)}
    </ol>
    {sorted.length > 10 && <button type="button" aria-expanded={expanded} className="mt-4 min-h-10 text-sm font-semibold text-[#155950] underline underline-offset-4" onClick={() => { setExpanded(!expanded); setSelected(""); }}>
      {expanded ? "Mostrar las 10 primeras" : `Ver las ${sorted.length} categorías`}
    </button>}
  </figure>;
}
