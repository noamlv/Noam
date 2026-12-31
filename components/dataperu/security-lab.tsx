"use client";

import { useState } from "react";
import type { SecurityChartData as Chart } from "@/lib/seguridad";
import { ranks, scenario } from "@/lib/security-metrics";
import { Exhibit, Picker, fmt, percent, signed, palette, type Source } from "./exhibit";

const stat = "mb-3 block text-4xl font-medium tracking-tight text-[#12675b]";
const btn =
  "rounded-full border border-[#a5bcb5] bg-white px-4 py-2 text-sm aria-pressed:bg-ink aria-pressed:text-white";
type Props = { counts: Chart; rates: Chart; source: Source };

export function Rankings({ counts, rates, source }: Props) {
  const [crime, setCrime] = useState(2);
  const [year, setYear] = useState(1);
  const [name, choose] = useState("Tumbes");
  const [limit, setLimit] = useState(3);
  const rows = ranks(counts, rates, crime, year);
  const right = [...rows].sort((a, b) => (a.byRate ?? Infinity) - (b.byRate ?? Infinity));
  const item = rows.find((r) => r.name === name)!;
  const names = rows.map((r) => r.name).sort((a, b) => a.localeCompare(b, "es"));
  const period = counts.series[year].name;
  const crimeName = counts.labels[crime];
  const total = counts.series[year].values[crime]!;
  const leading = rows.slice(0, limit).reduce((s, r) => s + r.count!, 0);
  const [prior, current] = counts.areas![name].map((series) => series[crime]);
  const y = (i: number) => i * 23 + 39;
  return (
    <Exhibit
      title="Denuncias y población"
      context={crimeName + " · Enero a noviembre de " + period}
      source={source}
      method="SIDPOL, por fecha del hecho. Cada puesto equivale a uno más el número de territorios con una cifra mayor. Las tasas publicadas por cada 100 000 habitantes pueden empatar. Una denuncia no equivale a una víctima."
      insight={
        <>
          <strong className={stat}>{name}</strong>
          {item.count === null || item.rate === null ? (
            "No hay cifras suficientes para comparar ambos puestos."
          ) : (
            <>
              Con {fmt(item.count)} denuncias, ocupa el puesto {item.byCount} por cantidad y el {item.byRate}{" "}
              por tasa ({fmt(item.rate)} por cada 100 000 habitantes).
            </>
          )}
          {prior !== null && current !== null && prior > 0 && (
            <p className="mt-3 text-sm leading-6 text-muted">
              {fmt(prior)} en 2025 y {fmt(current)} en 2026
              {current !== prior
                ? " (" + percent(Math.abs(current - prior), prior) + (current > prior ? " más" : " menos") + ")"
                : " (sin cambio)"}
              .
            </p>
          )}
        </>
      }
      controls={
        <>
          <Picker label="Delito" options={counts.labels} value={crime} onChange={setCrime} />
          <div className="flex gap-2">
            {counts.series.map((s, i) => (
              <button className={btn} key={s.name} aria-pressed={year === i} onClick={() => setYear(i)}>
                {s.name}
              </button>
            ))}
          </div>
          <Picker
            label="Destacar territorio"
            options={names}
            value={names.indexOf(name)}
            onChange={(i) => choose(names[i])}
          />
          <div className="mt-2 border-t border-border pt-5">
            <Picker
              label="Concentración de denuncias"
              options={[1, 3, 5, 10].map((n) => (n === 1 ? "Primer territorio" : n + " primeros territorios"))}
              value={[1, 3, 5, 10].indexOf(limit)}
              onChange={(i) => setLimit([1, 3, 5, 10][i])}
            />
            <div className="my-3 h-2 bg-[#d6e7df]" aria-hidden>
              <div className="h-full bg-[#12675b]" style={{ width: (100 * leading) / total + "%" }} />
            </div>
            <p className="text-sm leading-6" aria-live="polite">
              {fmt(leading)} de {fmt(total)} denuncias ({percent(leading, total)} del total nacional).
            </p>
          </div>
        </>
      }
      rows={[
        [
          crimeName + " · Ene–nov " + period,
          "Denuncias",
          "Puesto por cantidad",
          "Tasa por 100 000",
          "Puesto por tasa"
        ],
        ...rows.map((r) => [r.name, r.count, r.byCount, r.rate, r.byRate])
      ]}
    >
      <svg
        viewBox={"0 0 412 " + y(rows.length)}
        className="mx-auto block w-full max-w-[550px]"
        fill="#19372e"
        role="img"
        aria-label={"Posiciones por cantidad y tasa de " + crimeName}
        fontSize="12"
      >
        <g fontWeight="600">
          <text y="13">Territorio</text>
          <text x="187" y="13" textAnchor="end">
            Denuncias
          </text>
          <text x="411" y="13" textAnchor="end">
            Por 100 mil
          </text>
        </g>
        {[...rows.filter((r) => r !== item), item].map((r) => {
          const a = y(rows.indexOf(r)),
            b = y(right.indexOf(r)),
            active = r === item;
          const color = active ? palette[1] : "#a5bdb7";
          const path = "M223 " + (a - 4) + " C275 " + (a - 4) + " 282 " + (b - 4) + " 332 " + (b - 4);
          return (
            <g
              key={r.name}
              className="cursor-pointer"
              onClick={() => choose(r.name)}
              fontWeight={active ? 700 : 400}
              fill={active ? "#aa391a" : "#173d35"}
            >
              <title>{r.name + ": " + fmt(r.count) + " denuncias · " + fmt(r.rate) + " por 100 mil"}</title>
              <rect width="220" y={a - 15} height={22} fill={active ? "#fbe9dd" : "transparent"} />
              <rect x="334" width="78" y={b - 15} height={22} fill={active ? "#fbe9dd" : "transparent"} />
              <text y={a}>{r.name}</text>
              <text x="187" y={a} textAnchor="end">
                {r.count === null ? "–" : fmt(r.count)}
              </text>
              <text x="205" y={a} textAnchor="middle">
                {r.byCount ?? "–"}
              </text>
              <text x="347" y={b} textAnchor="middle">
                {r.byRate ?? "–"}
              </text>
              <text x="410" y={b} textAnchor="end">
                {r.rate ?? "–"}
              </text>
              {r.byCount && r.byRate && (
                <g fill="none" stroke={color}>
                  <path d={path} strokeWidth={active ? 3 : 1.2} />
                  <circle cx="223" cy={a - 4} r="2" fill={color} />
                  <circle cx="332" cy={b - 4} r="2" fill={color} />
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </Exhibit>
  );
}

export function Contributions({ counts, source }: Omit<Props, "rates">) {
  const [crime, setCrime] = useState(2);
  const [excluded, setExcluded] = useState<string[]>([]);
  const { rows, selected, bars, before, after } = scenario(counts, crime, excluded);
  const [national0, national1] = counts.series.map((s) => s.values[crime]!);
  const delta = after - before;
  const label = counts.labels[crime];
  const columns = [
    { name: "2025", from: 0, to: before, delta: before },
    ...bars,
    { name: "2026", from: 0, to: after, delta: after }
  ];
  const peak = Math.max(1, ...columns.map((b) => b.to));
  const y = (v: number) => 210 - (170 * v) / peak;
  function tick(name: string) {
    setExcluded((prev) => (prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]));
  }
  return (
    <Exhibit
      title="Qué territorios explican el cambio"
      context={label + " · Denuncias de enero a noviembre"}
      source={source}
      method="SIDPOL por fecha del hecho. Se restan las denuncias de 2025 a las de 2026 en cada territorio con datos en ambos años. Las cinco mayores diferencias en valor absoluto se muestran por separado. El porcentaje usa el total inicial de los territorios incluidos."
      insight={
        <>
          <strong className={stat}>
            {before ? (delta < 0 ? "−" : delta > 0 ? "+" : "") + percent(Math.abs(delta), before) : "Sin base"}
          </strong>
          {selected.length ? (
            <>
              {selected.length === 1 ? "En " + selected[0].name : "En " + selected.length + " territorios"}, las
              denuncias pasaron de {fmt(before)} en 2025 a {fmt(after)} en 2026.
            </>
          ) : (
            "Selecciona un territorio para comparar."
          )}
          {selected.length !== Object.keys(counts.areas!).length && (
            <p className="mt-3 text-sm text-muted">
              Perú: {fmt(national0)} en 2025 y {fmt(national1)} en 2026.
            </p>
          )}
          {rows.length !== Object.keys(counts.areas!).length && (
            <p className="mt-2 text-sm">Apurímac y Moquegua solo tienen datos para uno de los dos años.</p>
          )}
        </>
      }
      controls={
        <>
          <Picker
            label="Delito"
            options={counts.labels}
            value={crime}
            onChange={(i) => {
              setCrime(i);
              setExcluded([]);
            }}
          />
          <details>
            <summary className="cursor-pointer font-medium">Excluir territorios ({excluded.length})</summary>
            <div className="mt-2 max-h-52 overflow-auto">
              {rows.map((r) => (
                <label key={r.name} className="flex items-center gap-2 py-2 text-sm">
                  <input type="checkbox" checked={excluded.includes(r.name)} onChange={() => tick(r.name)} />
                  {r.name}
                  <span className="ml-auto">{signed(r.delta)}</span>
                </label>
              ))}
            </div>
          </details>
          <div className="flex flex-wrap gap-2">
            {!excluded.length && (
              <button className={btn} onClick={() => tick("Lima Metropolitana")}>
                Sin Lima Metropolitana
              </button>
            )}
            {excluded.length > 0 && (
              <button className={btn} onClick={() => setExcluded([])}>
                Restablecer
              </button>
            )}
          </div>
        </>
      }
      legend={
        "Aumento en verde · Reducción en terracota" + (excluded.length ? " · Sin " + excluded.join(", ") : "")
      }
      rows={[
        [label + " · Enero a noviembre", "2025", "2026", "Diferencia", "Incluido"],
        ...rows.map((r) => [r.name, r.before, r.after, r.delta, excluded.includes(r.name) ? "No" : "Sí"]),
        ["Total incluido", before, after, delta, "Sí"]
      ]}
    >
      <svg
        viewBox="0 0 480 302"
        className="w-full"
        role="img"
        aria-label="Cambio acumulado de denuncias por territorio"
        fontSize="12"
        fill="#19372e"
      >
        {[0, 0.5, 1].map((v) => (
          <path key={v} d={"M0 " + y(v * peak) + "H480"} stroke="#d5dfd8" />
        ))}
        {columns.map((bar, i) => {
          const w = 480 / columns.length,
            a = y(bar.from),
            b = y(bar.to),
            end = !i || i === columns.length - 1;
          return (
            <g key={bar.name} transform={"translate(" + w * (i + 0.5) + " 0)"}>
              {!end && (
                <line x1={-w * 0.7} x2={-w * 0.3} y1={a} y2={a} stroke="#496658" strokeDasharray="2 2" />
              )}
              <rect
                x={-w * 0.31}
                y={Math.min(a, b)}
                width={w * 0.62}
                height={Math.abs(a - b)}
                fill={end ? "#203a42" : palette[+(bar.delta < 0)]}
              />
              <text y={Math.min(a, b) - 8} textAnchor="middle">
                {end ? fmt(bar.to) : signed(bar.delta)}
              </text>
              <text transform="translate(13 225) rotate(-45)" textAnchor="end">
                {bar.name.replace("Lima Metropolitana", "Lima Metrop.")}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="text-sm text-muted">
        Las barras verdes suman denuncias y las de color terracota las restan.
      </p>
    </Exhibit>
  );
}
