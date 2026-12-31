"use client";

import { useState } from "react";
import { facilities, medals } from "@/data/processed/ipd-deporte.json";

const format = (n: number) => n.toLocaleString("es-PE");
const medalOptions = [
  ["total", "Total", "#19685d"],
  ["gold", "Oro", "#956409"],
  ["silver", "Plata", "#506889"],
  ["bronze", "Bronce", "#aa492d"]
] as const;

function Trend({ years, values, color, label }: {
  years: number[]; values: number[]; color: string; label: string;
}) {
  const max = Math.max(...values);
  const points = values.map((n, i) => ({ x: 100 * i / (years.length - 1), y: 100 * (1 - n / max) }));
  return (
    <figure aria-label={label} className="px-5 pb-9 pt-10 tabular-nums">
      <div className="relative h-36 sm:h-48">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden className="absolute inset-0 h-full w-full overflow-visible">
          {[0, 25, 50, 75, 100].map(y => <line key={y} x1="0" x2="100" y1={y} y2={y} vectorEffect="non-scaling-stroke" stroke="#15211d" strokeOpacity=".12" />)}
          <polygon points={`0,100 ${points.map(p => p.x + "," + p.y).join(" ")} 100,100`} fill={color} fillOpacity=".07" />
          <polyline points={points.map(p => p.x + "," + p.y).join(" ")} stroke={color} strokeWidth="3" vectorEffect="non-scaling-stroke" fill="none" strokeLinejoin="round" />
        </svg>
        <ol aria-live="polite" aria-atomic="true">
          {points.map(({ x, y }, i) => (
            <li key={years[i]} className="absolute inset-y-0 text-xs sm:text-sm" style={{ left: x + "%" }}>
              <span className="absolute top-full mt-3 -translate-x-1/2 text-muted">{years[i]}</span>
              <span className="absolute -translate-x-1/2 -translate-y-full pb-2 font-medium" style={{ top: y + "%" }}>{format(values[i])}</span>
              <span aria-hidden className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white" style={{ top: y + "%", backgroundColor: color }} />
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}

export function MedalChart() {
  const [key, setKey] = useState<typeof medalOptions[number][0]>("total");
  const [, label, color] = medalOptions.find(o => o[0] === key)!;
  return (
    <div>
      <div role="group" aria-label="Tipo de medalla" className="mb-4 flex flex-wrap gap-1 text-sm">
        {medalOptions.map(([value, name, tone]) => (
          <button type="button" key={value} onClick={() => setKey(value)} aria-pressed={key === value}
            className="min-h-11 rounded-full px-3 hover:bg-panel sm:px-5"
            style={value === key ? { backgroundColor: tone, color: "white" } : undefined}>{name}</button>
        ))}
      </div>
      <Trend years={medals.years} values={medals[key]} color={color} label={`Medallas internacionales: ${label}`} />
    </div>
  );
}

export function FacilitiesChart() {
  const [type, setType] = useState(0);
  const rows = Object.entries(facilities.regions)
    .map(([region, counts]) => ({ region, n: counts[type] }))
    .sort((a, b) => (b.n ?? -1) - (a.n ?? -1));
  const max = rows[0].n ?? 1;
  const history = facilities.history[type];
  const name = facilities.types[type];
  return (
    <div className="mt-9 grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
      <div>
        <label className="block text-sm font-medium">Tipo de instalación
          <select className="mt-2 block w-full rounded-lg border border-border bg-white p-3 text-base" value={type} onChange={e => setType(Number(e.target.value))}>
            {facilities.types.map((t, i) => <option value={i} key={t}>{i === 0 ? "Todas las instalaciones" : t}</option>)}
          </select>
        </label>
        <h3 className="mt-9 text-xl font-medium tracking-tight">Evolución nacional</h3>
        <Trend years={facilities.years} values={history} label={name} color="#a4472a" />
        <p className="mt-6 leading-7" aria-live="polite">
          {rows[0].region} y {rows[1].region} reúnen el {((max + (rows[1].n ?? 0)) * 100 / history[history.length - 1]).toFixed(1)} % del total de 2025.
        </p>
      </div>
      <div>
        <h3 className="mb-5 text-xl font-medium tracking-tight">Por departamento en 2025</h3>
        <ol aria-label={name} className="space-y-2 tabular-nums">
          {rows.map(({ region, n }) => (
            <li key={region} className="grid grid-cols-[7rem_1fr_3rem] items-center gap-2 text-sm">
              {region}
              <div aria-hidden className="h-2 overflow-hidden rounded-full bg-black/5">
                {n != null && <div className="h-full rounded-full bg-[#207568]" style={{ width: (100 * n / max) + "%" }} />}
              </div>
              <span className="text-right">{n == null ? <span aria-label="Sin cifra publicada">–</span> : format(n)}</span>
            </li>
          ))}
        </ol>
        {rows.some(({ n }) => n == null) && <p className="mt-3 text-sm text-muted">– Sin cifra publicada</p>}
      </div>
    </div>
  );
}
