"use client";

import { useState } from "react";
import type { SecurityChartData as Chart } from "@/lib/seguridad";
import { Exhibit, Picker, fmt, percent, signed, palette, type Source } from "./exhibit";
import { Trend } from "./series";

type Props = { chart: Chart; source: Source };
const stat = "mb-3 block text-4xl font-medium tracking-tight text-[#12675b]";
const base = { role: "img", fontSize: 13, fill: "#18332e", className: "mx-auto block w-full max-w-[590px]" };

export function HomicideChanges({ chart, source }: Props) {
  const [area, setArea] = useState("La Libertad");
  const [view, setView] = useState(0);
  const rows = Object.entries(chart.areas!)
    .map(([name, values]) => {
      const before = values[0][0]!,
        after = values[1][0]!;
      return { name, before, after, delta: after - before };
    })
    .sort((a, b) => b.delta - a.delta || a.name.localeCompare(b.name, "es"));
  const [first, last] = chart.series.map((s) => s.values[0]!);
  const chosen = rows.find((r) => r.name === area)!;
  const names = rows.map((r) => r.name).sort((a, b) => a.localeCompare(b, "es"));
  const up = rows.filter((r) => r.delta > 0).length;
  const down = rows.filter((r) => r.delta < 0).length;
  const visible = rows.filter((r) => view === 0 || (view === 1 ? r.delta > 0 : r.delta < 0));
  const max = Math.max(...rows.map((r) => Math.abs(r.delta)));
  return (
    <Exhibit
      title="El descenso nacional no fue uniforme"
      context="Víctimas de homicidio · Enero a noviembre de 2025 y 2026"
      source={source}
      method="Víctimas según el lugar del hecho. Para cada territorio se resta la cifra de 2025 a la de 2026. Son diferencias en el número de personas, no tasas de homicidio."
      insight={
        <>
          <strong className={stat}>{fmt(first - last)} víctimas menos</strong>
          Perú pasó de {fmt(first)} a {fmt(last)} víctimas. La cifra bajó en {down} territorios, subió en {up} y
          se mantuvo en {rows.length - up - down}.<p className="mt-5 font-medium">{area}</p>
          <p>
            {chosen.before} víctimas en 2025 y {chosen.after} en 2026
            {chosen.delta === 0 ? "." : " (" + signed(chosen.delta) + ")."}
          </p>
        </>
      }
      controls={
        <>
          <Picker
            label="Comparar territorios"
            value={view}
            options={["Todos", "Con aumento", "Con reducción"]}
            onChange={(i) => {
              setView(i);
              if (i) setArea(rows.find((r) => (i === 1 ? r.delta > 0 : r.delta < 0))!.name);
            }}
          />
          <Picker
            label="Territorio"
            options={names}
            value={names.indexOf(area)}
            onChange={(i) => {
              setArea(names[i]);
              setView(0);
            }}
          />
        </>
      }
      legend="Variación absoluta de víctimas entre 2025 y 2026"
      rows={[
        ["Territorio", "2025", "2026", "Diferencia"],
        ...visible.map((r) => [r.name, r.before, r.after, r.delta])
      ]}
    >
      <svg
        {...base}
        viewBox={"0 0 470 " + (visible.length * 23 + 35)}
        aria-label="Cambio del número de víctimas por territorio"
      >
        <text y="14">Lugar del hecho</text>
        <text x="302" y="14" textAnchor="end">
          Reducción
        </text>
        <text x="324" y="14">
          Aumento
        </text>
        <path d={"M313 22V" + (visible.length * 23 + 30)} stroke="#819489" />
        {visible.map((r, i) => {
          const w = (145 * Math.abs(r.delta)) / max;
          return (
            <g
              key={r.name}
              transform={"translate(0 " + (i * 23 + 25) + ")"}
              className="cursor-pointer"
              onClick={() => setArea(r.name)}
            >
              <title>{r.name + ": " + r.before + " en 2025, " + r.after + " en 2026"}</title>
              <rect width="470" height="22" fill={r === chosen ? "#f9ebde" : "transparent"} />
              <text y="16" fontWeight={r === chosen ? 700 : 400}>
                {r.name}
              </text>
              <rect
                x={r.delta > 0 ? 313 : 313 - w}
                width={w}
                y="6"
                height="10"
                fill={r.delta > 0 ? palette[1] : palette[0]}
              />
              <text x={r.delta >= 0 ? 318 + w : 308 - w} y="16" textAnchor={r.delta >= 0 ? "start" : "end"}>
                {signed(r.delta)}
              </text>
            </g>
          );
        })}
      </svg>
    </Exhibit>
  );
}

export function HomicideMethods({ chart, source }: Props) {
  const [active, setActive] = useState(0);
  const values = chart.series[0].values.map((v) => v!);
  const total = values.reduce((a, b) => a + b, 0);
  return (
    <Exhibit
      title="Casi ocho de cada diez víctimas murieron por arma de fuego"
      context="Perú · Enero a noviembre de 2026"
      source={source}
      method="Se divide el número de víctimas de cada categoría entre las víctimas de homicidio del periodo. La PNP agrupa en «Otros» los medios que no desglosa."
      insight={
        <>
          <strong className={stat}>{percent(values[active], total)}</strong>
          {chart.labels[active]}: {fmt(values[active])} de {fmt(total)} víctimas.
        </>
      }
      controls={<Picker label="Medio utilizado" value={active} options={chart.labels} onChange={setActive} />}
      rows={[
        ["Medio", "Víctimas", "Porcentaje"],
        ...values.map((v, i) => [chart.labels[i], v, +((100 * v) / total).toFixed(1)])
      ]}
    >
      <svg {...base} viewBox="0 0 460 210" aria-label="Distribución según el medio utilizado">
        {values.map((v, i) => (
          <g key={i} className="cursor-pointer" onClick={() => setActive(i)}>
            <title>{chart.labels[i] + ": " + fmt(v)}</title>
            <circle
              cx="102"
              cy="105"
              r="76"
              fill="none"
              stroke={palette[i]}
              strokeWidth={i === active ? 38 : 27}
              pathLength={total}
              strokeDasharray={v + " " + (total - v)}
              strokeDashoffset={-values.slice(0, i).reduce((a, b) => a + b, 0)}
              transform="rotate(-90 102 105)"
            />
            <rect
              x="215"
              y={31 + 36 * i}
              height="32"
              width="243"
              fill={i === active ? "#edf4ef" : "transparent"}
              rx="4"
            />
            <rect x="224" y={42 + 36 * i} width="10" height="10" fill={palette[i]} />
            <text x="242" y={52 + 36 * i} fontWeight={i === active ? 700 : 400}>
              {chart.labels[i]}
            </text>
            <text x="450" y={52 + 36 * i} textAnchor="end">
              {fmt(v)}
            </text>
          </g>
        ))}
        <text x="102" y="105" textAnchor="middle" fontWeight="600" fontSize="24">
          {fmt(total)}
        </text>
        <text x="102" y="124" textAnchor="middle">
          víctimas
        </text>
      </svg>
    </Exhibit>
  );
}

export function MonthlyHomicides({ chart, methods, source }: Props & { methods: Chart }) {
  const [month, select] = useState(10);
  const [view, choose] = useState(0);
  const labels = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre"
  ];
  const counts = chart.series[0].values.map((v) => v!);
  const rows = counts.map((v, i) => {
    const firearms = methods.series[0].values[i]!,
      knives = methods.series[1].values[i]!;
    return [firearms, knives, v - firearms - knives];
  });
  const max = Math.max(...counts);
  const modes = ["Composición mensual", "Total de víctimas", "Armas de fuego y armas blancas"];
  const cols = ["Arma de fuego", "Arma blanca", "Otros medios"];
  return (
    <Exhibit
      title="Noviembre fue el mes con más víctimas"
      context={modes[view] + " · 2026"}
      source={source}
      method="El resto de medios se calcula restando al total de cada mes las víctimas por arma de fuego y por arma blanca. Incluye objetos contundentes. Las cifras de la PNP son preliminares."
      insight={
        <>
          <strong className={stat}>{fmt(max)} víctimas</strong>
          En noviembre hubo {counts[10] - counts[8]} víctimas más que en septiembre, el mes con menos casos.
          {view === 0 && (
            <p className="mt-4">
              {labels[month]}: {rows[month][0]} de {counts[month]} víctimas murieron por arma de fuego (
              {percent(rows[month][0], counts[month])}).
            </p>
          )}
        </>
      }
      controls={
        <>
          <Picker label="Vista mensual" options={modes} value={view} onChange={choose} />
          {view === 0 && <Picker label="Mes" options={labels} value={month} onChange={select} />}
        </>
      }
      rows={[["Mes de 2026", ...cols, "Total"], ...rows.map((r, i) => [labels[i], ...r, counts[i]])]}
      legend={view === 0 ? "De abajo arriba: " + cols.join(", ") : modes[view]}
    >
      {view !== 0 ? (
        <Trend key={view} chart={view === 1 ? chart : methods} />
      ) : (
        <>
          <div className="mb-4 flex flex-wrap gap-3 text-sm">
            {cols.map((col, i) => (
              <span key={col} style={{ color: palette[i] }}>
                ● {col}
              </span>
            ))}
          </div>
          <svg {...base} viewBox="0 0 462 235" aria-label="Víctimas por mes y medio utilizado en 2026">
            {rows.map((row, i) => (
              <g
                key={i}
                transform={"translate(" + (i * 42 + 21) + " 0)"}
                className="cursor-pointer"
                textAnchor="middle"
                onClick={() => select(i)}
              >
                <rect x="-20" width="40" height="235" fill={i === month ? "#e4efe7" : "transparent"} />
                <text y={194 - (168 * counts[i]) / max}>{counts[i]}</text>
                {row.map((n, j) => (
                  <rect
                    key={j}
                    x="-14"
                    width="28"
                    y={201 - (168 * row.slice(0, j + 1).reduce((a, b) => a + b, 0)) / max}
                    height={(168 * n) / max}
                    fill={palette[j]}
                  >
                    <title>{cols[j] + ": " + n}</title>
                  </rect>
                ))}
                <text y="223">{chart.labels[i]}</text>
              </g>
            ))}
          </svg>
        </>
      )}
    </Exhibit>
  );
}
