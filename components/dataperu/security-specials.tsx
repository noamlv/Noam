"use client";

import { useState } from "react";
import type { SecurityChartData as Chart } from "@/lib/seguridad";
import { Exhibit, fmt, palette, percent, Picker, type Source } from "./exhibit";

type Props = { chart: Chart; source: Source };
const stat = "mb-2 block text-4xl font-medium tracking-tight text-[#12675b]";
const base = { role: "img", fill: "#18332e", fontSize: 13, className: "mx-auto w-full max-w-[590px]" };

export function Week({ chart, other, source }: Props & { other: Chart }) {
  const [day, setDay] = useState(5);
  const [hour, setHour] = useState(2);
  const periods = [...chart.series, ...other.series];
  const days = chart.labels;
  const matrix = days.map((name, i) => [
    ...chart.series.map((s) => s.values[i]!),
    ...other.series.map((s) => s.values[other.labels.indexOf(name)]!)
  ]);
  const cells = matrix.flat(),
    max = Math.max(...cells),
    min = Math.min(...cells);
  const total = cells.reduce((s, n) => s + n, 0);
  return (
    <Exhibit
      title="El sábado por la tarde concentra más denuncias"
      context="Delitos patrimoniales · Enero a noviembre de 2026"
      source={source}
      method="Denuncias agrupadas por el día y la franja en que ocurrió el hecho. Son acumulados del periodo, no promedios por día. El color compara las 28 combinaciones."
      insight={
        <>
          <strong className={stat}>{fmt(matrix[day][hour])}</strong>
          {days[day]} · {periods[hour].name.toLowerCase()}. Representan el {percent(matrix[day][hour], total)}{" "}
          de las {fmt(total)} denuncias con este detalle.
        </>
      }
      controls={
        <div className="grid grid-cols-2 gap-2">
          <Picker label="Día" value={day} options={days} onChange={setDay} />
          <Picker label="Franja" value={hour} options={periods.map((s) => s.name)} onChange={setHour} />
        </div>
      }
      rows={[["Día", ...periods.map((s) => s.name)], ...matrix.map((row, i) => [days[i], ...row])]}
    >
      <svg {...base} viewBox="0 0 430 341" aria-label="Denuncias por día y franja horaria">
        {periods.map((s, i) => (
          <text textAnchor="middle" key={s.name} fontSize="12" x={116 + i * 89} y="18">
            {s.name}
          </text>
        ))}
        {matrix.map((row, i) => (
          <g key={i} transform={"translate(0 " + (28 + 45 * i) + ")"}>
            <text y="25">{days[i]}</text>
            {row.map((n, j) => {
              const level = Math.round((5 * (n - min)) / (max - min));
              return (
                <g
                  key={j}
                  className="cursor-pointer"
                  onClick={() => {
                    setDay(i);
                    setHour(j);
                  }}
                >
                  <rect
                    x={74 + 89 * j}
                    width="84"
                    height="40"
                    rx="3"
                    stroke={day === i && hour === j ? "#c2471a" : "none"}
                    strokeWidth="3"
                    fill={["#eef6ef", "#cce6d9", "#91cdb8", "#499984", "#1a6e61", "#0d443e"][level]}
                  />
                  <text
                    x={116 + 89 * j}
                    y="25"
                    textAnchor="middle"
                    fontWeight="500"
                    fill={level >= 4 ? "white" : "#0c2420"}
                  >
                    {fmt(n)}
                  </text>
                </g>
              );
            })}
          </g>
        ))}
      </svg>
    </Exhibit>
  );
}

export function Waffle({ chart, source }: Props) {
  const rate = chart.series[0].values[0]!;
  return (
    <Exhibit
      title="Menos de una de cada cinco víctimas denunció"
      context="Perú urbano · 2025"
      source={source}
      method="Porcentaje de víctimas que dijeron haber denunciado el hecho. Cada cuadro equivale a un punto porcentual; el relleno parcial representa la fracción."
      rows={[["Respuesta", "Porcentaje"], ...chart.labels.map((l, i) => [l, chart.series[0].values[i]])]}
      insight={
        <>
          <strong className={stat}>{fmt(rate)} %</strong>denunció el hecho. El {fmt(chart.series[0].values[1])}{" "}
          % no lo hizo.
        </>
      }
    >
      <svg {...base} className="mx-auto w-full max-w-[370px]" viewBox="0 0 320 348" aria-label={chart.title}>
        {Array.from({ length: 100 }, (_, i) => (
          <g key={i} transform={"translate(" + 32 * (i % 10) + " " + 32 * Math.floor(i / 10) + ")"}>
            <rect width="28" height="28" fill="#dce7e2" />
            <rect width={Math.min(1, Math.max(0, rate - i)) * 28} height="28" fill={palette[0]} />
          </g>
        ))}
        <text y="340" fill={palette[0]}>
          Denunciaron: {fmt(rate)} %
        </text>
        <text x="316" y="340" textAnchor="end">
          No: {fmt(chart.series[0].values[1])} %
        </text>
      </svg>
    </Exhibit>
  );
}

export function Pyramid({ chart, source }: Props) {
  const max = Math.max(...chart.series.flatMap((s) => s.values.map((v) => v!)));
  return (
    <Exhibit
      title="Las adolescentes de 12 a 17 años reúnen la mayor cantidad de denuncias"
      context="Desapariciones · 2025"
      insight={
        <>
          <strong className={stat}>{fmt(max)}</strong>denuncias por desaparición de adolescentes mujeres, frente
          a {fmt(chart.series[1].values[2])} de varones de la misma edad.
        </>
      }
      method="Se comparan los conteos publicados por grupo de edad y sexo. Hay 55 denuncias sin ambos datos completos."
      source={source}
      rows={[
        ["Edad", ...chart.series.map((s) => s.name)],
        ...chart.labels.map((l, i) => [l, ...chart.series.map((s) => s.values[i])])
      ]}
    >
      <svg {...base} viewBox="0 0 450 258" aria-label={chart.title}>
        {chart.series.map((s, j) => (
          <g key={j} fill={palette[j]}>
            <text x={j ? 270 : 180} y="17" textAnchor={j ? "start" : "end"}>
              {s.name}
            </text>
            {s.values.map((n, i) => {
              const w = (135 * n!) / max;
              return (
                <g key={i} transform={"translate(0 " + (i * 38 + 31) + ")"}>
                  <rect x={j ? 270 : 180 - w} width={w} height="22" />
                  <text x={j ? 275 + w : 175 - w} y="16" textAnchor={j ? "start" : "end"}>
                    {fmt(n)}
                  </text>
                  {!j && (
                    <text fill="#21362f" x="225" y="16" textAnchor="middle">
                      {chart.labels[i]}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        ))}
      </svg>
    </Exhibit>
  );
}

export function Fleet({ chart, source }: Props) {
  const [active, setActive] = useState(0);
  const [order, setOrder] = useState(0);
  const groups = Object.entries(chart.areas!)
    .map(([name, series]) => {
      const values = series[0].map((v) => v!);
      const total = values.reduce((a, b) => a + b, 0);
      return { name, values, total, share: values[0] / total };
    })
    .sort((a, b) => (order ? b.share - a.share : b.total - a.total));
  const total = groups.reduce((s, g) => s + g.total, 0);
  const row = groups[active];
  const color = [palette[0], "#efbd6a", "#b2482a"];
  return (
    <Exhibit
      title="Cuántos vehículos policiales están operativos"
      context="Flota por territorio · Julio de 2025"
      source={source}
      method="El ancho de cada columna corresponde a la cantidad de vehículos del territorio. La altura de cada color representa la proporción en ese estado dentro de la flota local."
      insight={
        <>
          <strong className={stat}>{percent(row.values[0], row.total)}</strong>de los {fmt(row.total)} vehículos
          de {row.name} estaban operativos.
          <ul className="mt-4 text-sm">
            {chart.labels.map((s, i) => (
              <li key={s} className="flex items-center gap-2">
                <span className="size-3" style={{ background: color[i] }} />
                {s}
                <b className="ml-auto">{fmt(row.values[i])}</b>
              </li>
            ))}
          </ul>
        </>
      }
      controls={
        <>
          <Picker label="Territorio" options={groups.map((g) => g.name)} value={active} onChange={setActive} />
          <Picker
            label="Ordenar por"
            options={["Tamaño de flota", "Porcentaje operativo"]}
            value={order}
            onChange={(i) => {
              setOrder(i);
              setActive(0);
            }}
          />
        </>
      }
      rows={[
        ["Territorio", ...chart.labels, "Total"],
        ...groups.map((g) => [g.name, ...g.values, g.total]),
        ["Perú", ...chart.series[0].values, total]
      ]}
      legend="Desde abajo: operativos, recuperables e irrecuperables"
    >
      <svg {...base} viewBox="0 0 460 303" aria-label="Tamaño y estado de la flota policial">
        {[0, 50, 100].map((n) => (
          <text key={n} x="36" y={250 - n * 2.2} textAnchor="end">
            {n}%
          </text>
        ))}
        {groups.map((g, i) => {
          const x = 43 + (410 * groups.slice(0, i).reduce((s, d) => s + d.total, 0)) / total,
            w = (410 * g.total) / total;
          return (
            <g key={g.name} onClick={() => setActive(i)} className="cursor-pointer">
              <title>{g.name + ": " + fmt(g.total) + " vehículos"}</title>
              {g.values.map((v, j) => (
                <rect
                  key={j}
                  x={x}
                  width={w}
                  y={245 - (220 * g.values.slice(0, j + 1).reduce((s, k) => s + k, 0)) / g.total}
                  height={(220 * v) / g.total}
                  fill={color[j]}
                  stroke="white"
                  strokeWidth=".65"
                />
              ))}
              {i === active && <path d={"M" + (x + w / 2) + " 255l-5 9h10Z"} fill="#15211d" />}
            </g>
          );
        })}
        <text x="43" y="289">
          {row.name} · {fmt(row.total)} de {fmt(total)} vehículos
        </text>
      </svg>
      <p className="text-sm text-muted">
        De abajo arriba: operativos, recuperables e irrecuperables. Las columnas más anchas corresponden a
        flotas más grandes.
      </p>
    </Exhibit>
  );
}

export function Budget({ chart, source, benchmark }: Props & { benchmark: number }) {
  const [name, setName] = useState("Arequipa");
  const [relative, toggle] = useState(0);
  const names = [...chart.labels].sort((a, b) => a.localeCompare(b, "es"));
  const rows = chart.labels
    .map((name, i) => {
      const pim = chart.series[0].values[i]!,
        spent = chart.series[1].values[i]!;
      return { name, pim, spent, rate: (100 * spent) / pim };
    })
    .sort((a, b) => b.rate - a.rate);
  const current = rows.find((r) => r.name === name)!;
  const max = Math.max(...rows.map((r) => r.pim));
  return (
    <Exhibit
      title="Qué parte del presupuesto de seguridad se gastó"
      source={source}
      context="Municipalidades · PP 0030 · A noviembre de 2026"
      insight={
        <>
          <strong className={stat}>{percent(current.spent, current.pim)}</strong>
          {name} gastó S/ {fmt(current.spent)} de los S/ {fmt(current.pim)} asignados.
          <p className="mt-3">En todo el país se ejecutó el {fmt(benchmark)} %.</p>
        </>
      }
      controls={
        <>
          <Picker
            label="Unidad ejecutora por territorio"
            options={names}
            value={names.indexOf(name)}
            onChange={(i) => setName(names[i])}
          />
          <Picker
            label="Escala"
            options={["Montos en soles", "Porcentaje ejecutado"]}
            value={relative}
            onChange={toggle}
          />
        </>
      }
      method="El gasto devengado se divide entre el presupuesto institucional modificado (PIM). La ubicación corresponde a la unidad ejecutora. El porcentaje nacional es el publicado por el Observatorio."
      legend={
        relative
          ? "Porcentaje ejecutado · Línea: promedio nacional"
          : "Soles · Verde claro: PIM · Verde oscuro: devengado"
      }
      rows={[
        ["Territorio", "PIM (S/)", "Devengado (S/)", "Ejecución (%)"],
        ...rows.map((r) => [r.name, r.pim, r.spent, Number(r.rate.toFixed(1))])
      ]}
    >
      <p className="mb-4 text-sm text-muted">
        {relative
          ? "La línea marca el avance nacional."
          : "En verde claro, el presupuesto. En verde oscuro, el gasto."}
      </p>
      <svg {...base} viewBox="0 0 460 633" aria-label="Ejecución por ubicación de las unidades ejecutoras">
        {rows.map((r, i) => {
          const width = relative ? 230 : (230 * r.pim) / max;
          return (
            <g
              key={r.name}
              transform={"translate(0 " + (i * 24 + 4) + ")"}
              className="cursor-pointer"
              onClick={() => setName(r.name)}
            >
              <title>{r.name + ": S/ " + fmt(r.spent) + " de S/ " + fmt(r.pim)}</title>
              <rect width="460" height="23" fill={r === current ? "#f9e8d9" : "transparent"} />
              <text y="16" fontWeight={r === current ? "700" : "400"}>
                {r.name}
              </text>
              <rect x="153" y="4" width={width} height="14" fill="#c4e3d8" />
              <rect x="153" y="7" width={(width * r.rate) / 100} height="8" fill={palette[0]} />
              <path d={"M" + (153 + width) + " 3v16"} stroke="#25534e" />
              <text x="458" y="16" textAnchor="end">
                {percent(r.spent, r.pim)}
              </text>
            </g>
          );
        })}
        {relative === 1 && (
          <path
            d={"M" + (153 + 2.3 * benchmark) + " 0V630"}
            stroke={palette[1]}
            strokeWidth="1.5"
            strokeDasharray="4 2"
          />
        )}
      </svg>
    </Exhibit>
  );
}
