"use client";

import { useState } from "react";
import { AthleteBreakdown } from "@/components/dataperu/athlete-breakdown";
import { AthleteRelationships } from "@/components/dataperu/athlete-relationships";
import type { AthleteRelationshipRow } from "@/lib/analysis-report";
import { padBySport2025, participation2025, support } from "@/data/processed/ipd-deporte.json";
import breakdowns from "@/data/processed/pad-breakdowns.json";

const number = new Intl.NumberFormat("es-PE");
const pct = new Intl.NumberFormat("es-PE", { style: "percent", maximumFractionDigits: 1 });

function Choices<T extends string>({ label, options, current, onChange }: {
  label: string; options: readonly T[]; current: T; onChange: (option: T) => void;
}) {
  return <div role="group" aria-label={label} className="flex flex-wrap gap-1 text-sm">
    {options.map(option => <button key={option} aria-pressed={current === option} type="button"
      onClick={() => onChange(option)}
      className="min-h-11 rounded-full px-3.5 font-medium hover:bg-black/5 aria-pressed:bg-[#165e53] aria-pressed:text-white">
      {option}
    </button>)}
  </div>;
}

const programs = ["PAD y maratonistas", "Solo PAD"] as const;
export function Beneficiaries() {
  const [program, setProgram] = useState<typeof programs[number]>(programs[0]);
  const [expanded, setExpanded] = useState(false);
  const includeMarathon = program === programs[0];
  const marathon = includeMarathon ? support.marathon.at(-1)! : 0;
  const other = "Otras organizaciones deportivas";
  const rows = Object.entries(padBySport2025).filter(([name]) => name !== other)
    .map(([name, pad]) => ({ name, pad, total: pad + (name === "Atletismo" ? marathon : 0) }))
    .sort((a,b) => b.total - a.total);
  return <figure>
    <figcaption className="mb-4 text-xl font-medium tracking-tight">Beneficiarios por federación en 2025</figcaption>
    <Choices label="Programas de apoyo" options={programs} current={program} onChange={setProgram} />
    <p className="my-5 text-sm leading-6" aria-live="polite">{includeMarathon
      ? "Atletismo suma 45 deportistas: 25 del PAD y 20 del programa de maratonistas."
      : "Bádminton encabeza el PAD con 40 deportistas, seguido de natación con 33."}</p>
    <ol className="space-y-3 text-sm tabular-nums">
      {rows.slice(0, expanded ? rows.length : 6).map(({name, pad, total}) =>
        <li className="grid grid-cols-[minmax(6rem,32%)_1fr_1.5rem] items-center gap-2" key={name}>
          {name}
          <div className="flex h-3 overflow-hidden rounded-r-sm" aria-hidden>
            <div className="bg-[#227569]" style={{ width: pad / 45 * 100 + "%" }} />
            {total > pad && <div className="bg-[#b24b30]" style={{ width: marathon / 45 * 100 + "%" }} />}
          </div>
          <span className="text-right">{total}</span>
        </li>)}
    </ol>
    {expanded && <p className="mt-4 text-sm text-muted">{other}: {padBySport2025[other]} beneficiarios.</p>}
    <button className="mt-4 min-h-11 text-sm font-medium text-rust underline underline-offset-4" type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
      {expanded ? "Ver las seis primeras" : "Ver la lista completa"}
    </button>
  </figure>;
}

const views = ["Federación", "Lugar de nacimiento", "Modalidad y año"] as const;
export function Funding({ rows }: { rows: AthleteRelationshipRow[] }) {
  const [view, setView] = useState<typeof views[number]>(views[0]);
  const territory = view === views[1];
  return <div className="mt-10 border-t border-border pt-9">
    <h3 className="mb-3 text-2xl font-medium tracking-tight">Montos de apoyo económico</h3>
    <p className="mb-5 max-w-2xl text-sm leading-6 text-muted">De enero de 2013 a septiembre de 2025. Una persona puede recibir apoyo en varios meses.</p>
    <Choices label="Comparar montos por" options={views} current={view} onChange={setView} />
    {view === views[2] ? <>
      <p className="mt-5 leading-7">PAD I y PAD II son niveles de apoyo. PNM corresponde al Programa Nacional de Maratonistas.</p>
      <AthleteRelationships rows={rows} />
    </> : <div className="grid gap-x-14 lg:grid-cols-[0.7fr_1.3fr]">
      <p className="mt-6 max-w-lg text-lg leading-8">{territory
        ? "Entre quienes nacieron en el Perú, los mayores montos corresponden a Lima, Arequipa y Junín. El departamento indica dónde nació el deportista, no dónde entrenó."
        : "Atletismo recibió el mayor monto total. En promedio por registro, tabla superó a atletismo: S/ 1,858 frente a S/ 1,498."}</p>
      <AthleteBreakdown key={view} groups={territory ? breakdowns.birthplace : breakdowns.federation}
        label={territory ? "Departamento de nacimiento o exterior" : "Federación o asociación deportiva"} accent={territory ? "#506889" : "#227569"} />
    </div>}
  </div>;
}

const areas = ["Región", "Ámbito de actividad"] as const;
const { regions, activities, columns } = participation2025;
const national = regions["Perú"];
type Distribution = (number | null)[];

function DistributionBars({ row, indexes, title, color }: {
  row: Distribution; indexes: number[]; title: string; color: string;
}) {
  return <figure>
    <figcaption className="mb-4 text-lg font-medium">{title}</figcaption>
    <ul className="space-y-4">{indexes.map(i => {
      const n = row[i];
      const share = (n ?? 0) / row[0]!;
      return <li key={i}>
        <div className="mb-2 flex flex-wrap justify-between gap-1 text-sm">
          <span>{columns[i]}</span>
          <span className="tabular-nums">{n === null ? "Sin cifra" : number.format(n) + " · " + pct.format(share)}</span>
        </div>
        <div className="relative h-3 rounded-r-sm bg-[#e2eae6]" aria-hidden>
          <div className="h-full rounded-r-sm" style={{ width: 100 * share + "%", backgroundColor: color }} />
          {row !== national && <div className="absolute -top-1 h-5 w-0.5 bg-ink ring-1 ring-white" style={{ left: 100 * national[i] / national[0] + "%" }} />}
        </div>
        {row !== national && <span className="sr-only">Perú: {pct.format(national[i] / national[0])}</span>}
      </li>;
    })}</ul>
  </figure>;
}

export function Participation() {
  const [area, setArea] = useState<typeof areas[number]>(areas[0]);
  const [choice, setChoice] = useState("Cusco");
  const byRegion = area === areas[0];
  const groups: Record<string, Distribution> = byRegion ? regions : activities;
  const row = groups[choice];
  const womenShare = row[2]! / row[0]!;
  const delta = (womenShare - national[2] / national[0]) * 100;
  return <div className="mt-8 grid gap-9 lg:grid-cols-[0.76fr_1.24fr] lg:gap-16">
    <div>
      <Choices label="Comparar participantes por" options={areas} current={area} onChange={option => {
        if (area !== option) {
          setArea(option);
          setChoice(option === areas[0] ? "Cusco" : "Escolar");
        }
      }} />
      <select value={choice} onChange={e => setChoice(e.target.value)} aria-label={area}
        className="my-5 block w-full min-w-0 rounded-lg border border-border bg-white p-3">
        {Object.keys(groups).map(name => <option key={name}>{name}</option>)}
      </select>
      <div aria-live="polite" aria-atomic="true">
        <p className="text-3xl font-medium tracking-tight tabular-nums">{number.format(row[0]!)} participantes</p>
        <p className="mt-3 leading-7">Las mujeres representaron el {pct.format(womenShare)}{row !== national
          ? `, ${Math.abs(delta).toFixed(1)} puntos porcentuales por ${delta > 0 ? "encima" : "debajo"} del promedio nacional (${pct.format(national[2] / national[0])}).`
          : " de la participación nacional."}</p>
      </div>
    </div>
    <div>
      <div className="grid gap-8 sm:grid-cols-2">
        <DistributionBars title="Sexo" row={row} indexes={[2,1]} color="#19685d" />
        <DistributionBars title="Grupos de edad" row={row} indexes={[3,4,5,6]} color="#aa492d" />
      </div>
      {row !== national && <p className="mt-6 flex items-center gap-2 text-sm text-muted"><span className="h-4 w-0.5 bg-ink" aria-hidden />Porcentaje nacional</p>}
    </div>
  </div>;
}
