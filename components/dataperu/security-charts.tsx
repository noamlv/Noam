"use client";

import { useState } from "react";
import type { SecurityChartData as Chart } from "@/lib/seguridad";

const colors = ["#176659", "#b5482c", "#4c62a2"];
const number = new Intl.NumberFormat("es-PE", { maximumFractionDigits: 3 });
const compact = new Intl.NumberFormat("es-PE", { notation: "compact", maximumFractionDigits: 2 });
const format = (v: number | null, unit = "") => v === null ? "Sin dato" :
  (unit === "S/" ? "S/ " : "") + number.format(v) + (unit === "%" ? " %" : "");
const link = "text-sm font-medium text-rust underline decoration-rust/40 underline-offset-4 hover:decoration-rust";
const select = "max-w-full rounded-lg border border-border bg-white px-3 py-2.5 text-base text-ink";
const extent = (c: Chart) => c.series.flatMap(s => s.values).filter((v): v is number => v !== null);

function areaData(chart: Chart, area: string): Chart {
  const rows = chart.areas?.[area];
  return rows ? { ...chart, series: chart.series.map((s, i) => ({ ...s, values: rows[i] })) } : chart;
}

function Area({ chart, area, onChange }: { chart: Chart; area: string; onChange: (value: string) => void }) {
  return <label className="flex flex-wrap items-center gap-3 text-sm font-medium">
    Ámbito
    <select className={select} value={area} onChange={e => onChange(e.target.value)}>
      <option value="">Perú</option>
      {Object.keys(chart.areas ?? {}).sort((a, b) => a.localeCompare(b, "es")).map(r => <option key={r}>{r}</option>)}
    </select>
  </label>;
}

function Table({ chart }: { chart: Chart }) {
  return <div className="mt-5 overflow-auto" tabIndex={0}>
    <table className="w-full text-right text-sm tabular-nums">
      <caption className="sr-only">{chart.title} ({chart.unit})</caption>
      <thead><tr><th scope="col" className="text-left">Grupo</th>{chart.series.map(s =>
        <th scope="col" key={s.name} className="py-2 pl-3 font-medium">{s.name}</th>)}</tr></thead>
      <tbody>{chart.labels.map((label, i) => <tr key={label} className="border-t border-border">
        <th scope="row" className="py-3 text-left font-normal">{label}</th>
        {chart.series.map(s => <td key={s.name} className="whitespace-nowrap pl-3">{format(s.values[i], chart.unit)}</td>)}
      </tr>)}</tbody>
    </table>
  </div>;
}

function Bars({ chart }: { chart: Chart }) {
  const [more, setMore] = useState(false);
  const max = Math.max(1, ...extent(chart));
  const labels = chart.labels;
  const cutoff = 8;
  return <>
    {chart.series.length > 1 && <div className="mb-5 flex flex-wrap gap-x-5 gap-y-1 text-sm">
      {chart.series.map((s, j) => <span key={s.name} className="flex items-center gap-2">
        <span style={{ background: colors[j] }} className="size-2.5 shrink-0 rounded-full" />{s.name}
      </span>)}
    </div>}
    <ul className="space-y-4 tabular-nums">
      {labels.slice(0, more ? labels.length : cutoff).map((name, i) =>
        <li key={name} className="text-sm">
          <div className="mb-1">{name}</div>
          <div className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-0.5">
            {chart.series.map(({ name, values }, j) => <div key={name} className="contents">
              <div className="h-2 rounded-sm bg-[#e9efeb]" aria-hidden>
                <div className="h-full rounded-sm transition-[width] duration-300 motion-reduce:transition-none"
                  style={{ backgroundColor: colors[j], width: ((values[i] ?? 0) / max * 100) + "%" }} />
              </div>
              <span className="text-right font-medium"><span className="sr-only">{name}: </span>{format(values[i], chart.unit)}</span>
            </div>)}
          </div>
        </li>)}
    </ul>
    {labels.length > cutoff && <button type="button" aria-expanded={more} className={link + " mt-4 py-1"} onClick={() => setMore(!more)}>
      {more ? "Mostrar menos" : "Mostrar los " + labels.length + " valores"}
    </button>}
  </>;
}

function Trend({ chart }: { chart: Chart }) {
  const { labels, series, unit } = chart;
  const last = labels.length - 1;
  const [index, setIndex] = useState(last);
  const values = extent(chart);
  const low = Math.min(0, ...values);
  const high = Math.max(1, ...values);
  const x = (i: number) => 55 + (335 * i / last);
  const y = (v: number) => 167 - 149 * (v - low) / (high - low);
  const ticks = [low, (low + high) / 2, high];
  const count = Math.min(last, labels.some(l => l.length > 5) ? 3 : 5);
  const steps = Array.from({ length: count + 1 }, (_, i) => Math.round(last * i / count));
  return <>
    <div aria-live="polite" className="text-sm tabular-nums">
      <strong className="font-medium">{labels[index]}</strong>
      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">{series.map((s, i) =>
        <span key={s.name} style={{ color: colors[i] }}>{s.name}: <b className="font-semibold">{format(s.values[index], unit)}</b></span>)}</div>
    </div>
    <svg viewBox="0 0 425 203" className="mt-3 w-full touch-pan-y select-none" aria-label={chart.title} role="img">
      {ticks.map(v => <g key={v}>
        <path d={`M55 ${y(v)}H390`} stroke="#d8dfdb" />
        <text x="48" y={y(v) + 4} fill="#54655c" fontSize="12" textAnchor="end">{compact.format(v)}</text>
      </g>)}
      {low < 0 && <path d={`M55 ${y(0)}H390`} stroke="#71867c" strokeDasharray="4 3" />}
      {steps.map(i => <text key={i} x={x(i)} y="190" fill="#54655c" fontSize="12" textAnchor="middle">{labels[i].replace(" (parcial)", "")}</text>)}
      <path d={`M${x(index)} 12V167`} stroke="#a7b1ab" strokeDasharray="3 3" />
      {series.map(({ name, values }, j) => <g key={name} stroke={colors[j]}>
        <path d={values.map((v, i) => v === null ? "" :
          (i === 0 || values[i - 1] === null ? "M" : "L") + x(i) + " " + y(v)).join(" ")} fill="none" strokeWidth="2.4" strokeLinejoin="round" />
        {values.map((v, i) => v !== null && <circle key={i} cx={x(i)} cy={y(v)} r={index === i ? 4.7 : 2.8} fill={index === i ? colors[j] : "white"} strokeWidth="1.7" />)}
      </g>)}
      {labels.map((l, i) => <rect key={l} x={x(i) - Math.min(22, 168 / last)} y="0" width={Math.min(44, 336 / last)} height="200"
        fill="transparent" className="cursor-pointer" onPointerEnter={() => setIndex(i)} onClick={() => setIndex(i)} />)}
    </svg>
    <label className="flex items-center gap-3 text-sm text-muted">
      Periodo
      <input className="min-w-0 flex-1 cursor-pointer accent-[#176659]" type="range" min={0} max={last}
        value={index} aria-valuetext={labels[index]} onChange={e => setIndex(Number(e.target.value))} />
    </label>
  </>;
}

function Figure({ chart, area }: { chart: Chart; area: string }) {
  const [table, setTable] = useState(false);
  const current = areaData(chart, area);
  return <figure className="min-w-0 border-t border-border pt-5">
    <figcaption className="mb-5">
      <h3 className="text-balance text-xl font-medium leading-tight tracking-tight">{chart.title}</h3>
      <div className="mt-2 flex items-baseline justify-between gap-3 text-sm text-muted">
        <span>{chart.areas ? (area || "Perú") + " · " : ""}{chart.unit === "%" ? "Porcentaje" : chart.unit}</span>
        <button type="button" className={link + " shrink-0 py-1"} onClick={() => setTable(!table)}>{table ? "Ver gráfico" : "Ver tabla"}</button>
      </div>
    </figcaption>
    {table ? <Table chart={current} /> : current.kind === "line" ? <Trend chart={current} /> : <Bars chart={current} />}
  </figure>;
}

export function SecurityCharts({ charts }: { charts: Chart[] }) {
  const [area, setArea] = useState("");
  const regional = charts.filter(c => c.areas);
  const others = charts.filter(c => !c.areas);
  const grid = "grid gap-x-14 gap-y-12 md:grid-cols-2";
  return <>
    {regional.length > 0 && <div>
      <Area chart={regional[0]} area={area} onChange={setArea} />
      <div className={grid + " mt-6"}>
        {regional.map(c => <Figure key={c.title} chart={c} area={area} />)}
      </div>
    </div>}
    {others.length > 0 && <div className={regional.length ? "mt-12" : ""}>
      {regional.length > 0 && <h3 className="mb-5 text-xl font-medium">Cifras nacionales</h3>}
      <div className={grid}>
        {others.map(c => <Figure key={c.title} chart={c} area="" />)}
      </div>
    </div>}
  </>;
}

export function CrimeComparison({ chart }: { chart: Chart }) {
  const [area, setArea] = useState("");
  const [crime, setCrime] = useState(2);
  const rows = areaData(chart, area).series;
  const before = rows[0].values[crime]!;
  const after = rows[1].values[crime]!;
  const change = before ? 100 * (after - before) / before : null;
  return <div className="min-w-0 rounded-2xl bg-[#edf3ef] p-6 md:p-8">
    <div className="flex flex-wrap gap-2">
      {chart.labels.slice(0, 4).map((label, i) => <button type="button" key={label} aria-pressed={crime === i}
        className="rounded-full border border-[#b9c9c1] px-4 py-2 text-sm font-medium hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
        onClick={() => setCrime(i)}>{label}</button>)}
    </div>
    <div className="my-6"><Area chart={chart} area={area} onChange={setArea} /></div>
    <div aria-live="polite" className="tabular-nums">
      <div className="text-sm text-muted">{chart.labels[crime]} en {area || "el Perú"} · Enero a noviembre</div>
      <div className="my-3 flex flex-wrap items-baseline gap-x-3">
        <strong className="text-4xl font-medium tracking-tight md:text-5xl">{format(after)}</strong>
        <span>denuncias en 2026</span>
      </div>
      <p className="mb-6 text-sm">{change === null ? "Sin referencia en 2025" : change === 0 ? "Sin cambios frente a 2025" :
        Math.abs(change).toLocaleString("es-PE", { maximumFractionDigits: 1 }) + " % " + (change > 0 ? "más" : "menos") + " que en 2025"}</p>
      <Bars chart={{ ...chart, labels: ["2025", "2026"], series: [{ name: chart.labels[crime], values: [before, after] }] }} />
    </div>
  </div>;
}
