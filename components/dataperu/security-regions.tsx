"use client";

import { useState } from "react";
import { Heading } from "@/components/ui";
import type { regionalComparison } from "@/lib/seguridad";

const input = "mt-1 w-full rounded-lg border border-border bg-white p-2.5 text-base text-ink";
const fmt = (v: number) => v.toLocaleString("es-PE");

export function RegionalComparison({ data }: { data: ReturnType<typeof regionalComparison> }) {
  const { rows, labels, sources } = data;
  const [area, setArea] = useState("Tumbes");
  const [crime, setCrime] = useState(2);
  const [resource, setResource] = useState<"officers" | "soles">("officers");
  const police = resource === "officers";
  const active = rows.find(r => r.area === area)!;
  const xmax = Math.ceil(Math.max(...rows.map(r => r[resource])) / 40) * 40;
  const ymax = Math.ceil(Math.max(...rows.map(r => r.complaints[crime])) / 40) * 40;
  const x = (v: number) => 40 + 372 * v / xmax;
  const y = (v: number) => 222 - 200 * v / ymax;
  const axis = police ? "Policías en comisarías por 100 000 habitantes" : "Presupuesto municipal de seguridad por habitante (S/)";
  const label = labels[crime] + ": denuncias por 100 000 habitantes";
  return <section className="border-b border-border py-12 md:py-16">
    <Heading>Recursos y denuncias por región</Heading>
    <p className="mt-4 max-w-3xl text-lg leading-8">En noviembre de 2026, Tumbes y Huancavelica tenían 318 y 317 policías en comisarías por cada 100 000 habitantes. En los primeros once meses del año registraron 307 y 7 denuncias por extorsión por cada 100 000 habitantes, respectivamente.</p>
    <div className="mt-8 grid items-center gap-x-14 gap-y-8 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="grid min-w-0 gap-5 text-sm font-medium">
        <div className="grid grid-cols-2 gap-3">
          <label>Delito
            <select className={input} value={crime} onChange={e => setCrime(Number(e.target.value))}>
              {labels.map((l, i) => <option key={l} value={i}>{l}</option>)}
            </select>
          </label>
          <label>Recurso
            <select className={input} value={resource} onChange={e => setResource(e.target.value === "soles" ? "soles" : "officers")}>
              <option value="officers">Policías</option>
              <option value="soles">Presupuesto</option>
            </select>
          </label>
        </div>
        <label>Región
          <select className={input} value={area} onChange={e => setArea(e.target.value)}>
            {rows.map(r => <option key={r.area}>{r.area}</option>)}
          </select>
        </label>
        <div className="rounded-xl bg-[#edf3ef] px-5 py-4" aria-live="polite">
          <p className="text-xl tracking-tight">{active.area}</p>
          <dl className="mt-3 divide-y divide-ink/10 tabular-nums">
            {[[label, fmt(active.complaints[crime])], [axis, fmt(active[resource])]].map(([name, value]) =>
              <div key={name} className="flex items-center justify-between gap-4 py-2">
                <dt className="font-normal">{name}</dt><dd className="text-2xl">{value}</dd>
              </div>)}
          </dl>
        </div>
      </div>
      <figure className="min-w-0">
        <figcaption className="text-sm">{label}</figcaption>
        <svg viewBox="0 0 440 255" className="mt-2 w-full overflow-visible" role="img" aria-label={label + ". " + axis}>
          {[0, 1, 2, 3, 4].map(i => <g key={i} fill="#58675f" fontSize="12">
            <path stroke="#d5dfda" d={`M40 ${y(i*ymax/4)}H412 M${x(i*xmax/4)} 22V222`} />
            <text textAnchor="end" x="32" y={y(i*ymax/4)+4}>{fmt(i*ymax/4)}</text>
            <text textAnchor="middle" y="244" x={x(i*xmax/4)}>{fmt(i*xmax/4)}</text>
          </g>)}
          {rows.map(r => <circle key={r.area} cx={x(r[resource])} cy={y(r.complaints[crime])}
            className="cursor-pointer fill-[#176659] hover:fill-rust" stroke="#fff" strokeWidth="1.25" r="5.5" opacity="0.85"
            onClick={() => setArea(r.area)}>
            <title>{r.area}</title>
          </circle>)}
          <g pointerEvents="none" transform={`translate(${x(active[resource])},${y(active.complaints[crime])})`}>
            <circle r="9" fill="#b5482c" stroke="white" strokeWidth="2" />
            <text fontSize="14" fontWeight="600" fill="#90381f" stroke="white" strokeWidth="4" paintOrder="stroke"
              textAnchor={active[resource] > xmax / 2 ? "end" : "start"} y="-14">{active.area}</text>
          </g>
        </svg>
        <p className="text-center text-sm">{axis}</p>
        <p className="mt-4 text-sm leading-6 text-muted">Cada punto es una región. Selecciónalo para ver sus cifras. Las denuncias corresponden a enero-noviembre de 2026 y los recursos, a noviembre.</p>
      </figure>
    </div>
    <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm">
      {["Personal policial", "Presupuesto municipal", "Denuncias"].map((text, i) =>
        <a className="text-rust underline decoration-rust/40 underline-offset-4" key={text} href={sources[i]}>{text}</a>)}
    </div>
  </section>;
}
