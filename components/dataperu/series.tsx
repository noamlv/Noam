"use client";

import { useState } from "react";
import type { SecurityChartData as Chart } from "@/lib/seguridad";
import { fmt, palette, percent, Picker } from "./exhibit";

const compact = new Intl.NumberFormat("es-PE", { notation: "compact", maximumFractionDigits: 1 });
const extent = (c: Chart) => c.series.flatMap((s) => s.values).filter((v): v is number => v !== null);
const base = { role: "img", fill: "#213c36", fontSize: 14, className: "block w-full tabular-nums" };

export function Trend({ chart }: { chart: Chart }) {
  const { labels, series, unit } = chart;
  const last = labels.length - 1;
  const [index, choose] = useState(last);
  const [show, setShow] = useState(-1);
  const active = series.map((s, j) => ({ ...s, j })).filter((s) => show < 0 || s.j === show);
  const values = extent({ ...chart, series: active });
  const low = Math.min(0, ...values),
    high = Math.max(1, ...values);
  const x = (i: number) => 68 + (358 * i) / last;
  const y = (v: number) => 208 - (182 * (v - low)) / (high - low);
  const n = Math.min(last, labels.some((l) => l.length > 5) ? 3 : 5);
  const ticks = Array.from({ length: n + 1 }, (_, i) => Math.round((i * last) / n));
  return (
    <>
      <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        {series.map((s, j) => (
          <button
            key={j}
            type="button"
            disabled={series.length === 1}
            aria-pressed={show === j}
            className="min-h-9 border-b-2 border-transparent text-left aria-pressed:border-current"
            style={{ color: palette[j] }}
            onClick={() => setShow(j === show ? -1 : j)}
          >
            {["●", "■", "▲"][j]} {s.name}
          </button>
        ))}
      </div>
      <svg {...base} viewBox="0 0 472 246" aria-label={chart.title} className="w-full touch-pan-y">
        {Array.from({ length: 5 }, (_, i) => low + ((high - low) * i) / 4).map((v, i) => (
          <g key={i}>
            <path d={"M68 " + y(v) + "H426"} stroke="#d7e2df" />
            <text x="60" y={y(v) + 4} textAnchor="end" fontSize="12">
              {compact.format(v)}
            </text>
          </g>
        ))}
        {low < 0 && <path d={"M68 " + y(0) + "H426"} stroke="#58776a" />}
        {ticks.map((i) => (
          <text x={x(i)} y="234" textAnchor="middle" key={i}>
            {labels[i].replace(" (parcial)", "*")}
          </text>
        ))}
        <path d={"M" + x(index) + " 10V208"} stroke="#83988e" strokeDasharray="3 3" />
        {active.map(({ values, j }) => (
          <g key={j} stroke={palette[j]}>
            <path
              strokeWidth="2.6"
              fill="none"
              strokeLinejoin="round"
              d={values
                .map((v, i) =>
                  v === null
                    ? ""
                    : (values[i - 1] == null || labels[i].includes("(parcial)") ? "M" : "L") + x(i) + " " + y(v)
                )
                .join(" ")}
            />
            {values.map(
              (v, i) =>
                v !== null && (
                  <g
                    key={i}
                    transform={"translate(" + x(i) + " " + y(v) + ")"}
                    strokeWidth="1.8"
                    fill={i === index ? palette[j] : "white"}
                  >
                    {j === 0 ? (
                      <circle r="4" />
                    ) : j === 1 ? (
                      <rect x="-4" y="-4" width="8" height="8" />
                    ) : (
                      <path d="M0 -5L5 4H-5Z" />
                    )}
                  </g>
                )
            )}
          </g>
        ))}
        {labels.map((l, i) => (
          <rect
            key={i}
            x={x(i) - 179 / last}
            width={358 / last}
            height="240"
            fill="transparent"
            className="cursor-pointer"
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") choose(i);
            }}
            onClick={() => choose(i)}
          />
        ))}
      </svg>
      {labels[last].includes("(parcial)") && <p className="text-sm text-muted">* Hasta noviembre de 2026</p>}
      <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
        <select
          aria-label={"Periodo de " + chart.title}
          className="rounded-lg border border-border bg-white p-2 text-base"
          value={index}
          onChange={(e) => choose(+e.target.value)}
        >
          {labels.map((l, i) => (
            <option key={i} value={i}>
              {l}
            </option>
          ))}
        </select>
        <div aria-live="polite">
          {active.map((s) => (
            <p key={s.j} style={{ color: palette[s.j] }}>
              {s.name}:{" "}
              <b>
                {fmt(s.values[index])}
                {unit === "%" ? " %" : ""}
              </b>
            </p>
          ))}
        </div>
      </div>
    </>
  );
}

function wrap(text: string, limit: number) {
  const lines = [""];
  for (const word of text.split(" ")) {
    if ((lines.at(-1)! + word).length > limit) lines.push("");
    lines[lines.length - 1] += word + " ";
  }
  return lines;
}

export function Bars({ chart }: { chart: Chart }) {
  const { labels, series } = chart;
  const [more, setMore] = useState(false);
  const [order, setOrder] = useState(0);
  const last = series.at(-1)!;
  const max = Math.max(1, ...extent(chart));
  const multiple = series.length > 1;
  const pairs = multiple && labels.length > 7;
  const budget = series[0].name === "Presupuesto modificado" && multiple;
  const long = labels.some((l) => l.length > 22);
  const indices = labels.map((_, i) => i);
  const diff = (i: number) =>
    last.values[i] === null || series[0].values[i] === null
      ? -Infinity
      : last.values[i]! - series[0].values[i]!;
  if (order)
    indices.sort((a, b) =>
      order === 1 ? (last.values[b] ?? -Infinity) - (last.values[a] ?? -Infinity) : diff(b) - diff(a)
    );
  const shown = indices.slice(0, more ? indices.length : 8);
  const x = (n: number) => 154 + (n / max) * 182;
  const rowHeight = long ? (multiple ? 83 : 62) : multiple && !pairs && !budget ? 60 : 36;
  return (
    <>
      {labels.length > 8 && (
        <div className="mb-4 max-w-xs">
          <Picker
            label="Orden"
            options={[
              "Original",
              "De mayor a menor" + (multiple ? " · " + last.name : ""),
              ...(multiple ? ["Mayor diferencia entre series"] : [])
            ]}
            value={order}
            onChange={setOrder}
          />
        </div>
      )}
      {multiple && (
        <div className="mb-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {series.map((s, j) => (
            <span key={j} style={{ color: palette[j] }}>
              {j ? "●" : "○"} {s.name}
            </span>
          ))}
        </div>
      )}
      <svg {...base} viewBox={"0 0 476 " + rowHeight * shown.length} aria-label={chart.title}>
        {shown.map((i, k) => {
          const a = series[0].values[i],
            b = last.values[i];
          return (
            <g key={i} transform={"translate(0 " + k * rowHeight + ")"}>
              {wrap(labels[i], long ? 57 : 20).map((line, j) => (
                <text key={j} y={(long ? 14 : 20) + j * 15} fontSize="13">
                  {line}
                </text>
              ))}
              {budget && a != null && b != null ? (
                <g transform={long ? "translate(0 46)" : "translate(0 9)"}>
                  <rect x={long ? 0 : 154} width={(a / max) * (long ? 348 : 196)} height="16" fill="#bedbd1" />
                  <rect
                    x={long ? 0 : 154}
                    y="4"
                    width={(b / max) * (long ? 348 : 196)}
                    height="8"
                    fill={palette[1]}
                  />
                  <path
                    d={"M" + ((long ? 0 : 154) + (a / max) * (long ? 348 : 196)) + " -2v20"}
                    stroke={palette[0]}
                    strokeWidth="2"
                  />
                  <text x="472" y="13" textAnchor="end">
                    {percent(b, a)}
                  </text>
                  <title>{"PIM: S/ " + fmt(a) + " · Devengado: S/ " + fmt(b)}</title>
                </g>
              ) : pairs && multiple ? (
                <g>
                  {a != null && b != null && (
                    <line x1={x(a)} x2={x(b)} y1="16" y2="16" stroke="#93b3ac" strokeWidth="3" />
                  )}
                  {a != null && (
                    <circle cx={x(a)} cy="16" r="5.5" stroke={palette[0]} strokeWidth="2" fill="white" />
                  )}
                  {b != null && <circle cx={x(b)} cy="16" r="4" fill={palette[1]} />}
                  <text x="470" y="20" textAnchor="end" fontSize="13">
                    <tspan fill={palette[0]}>{fmt(a)}</tspan> / <tspan fill={palette[1]}>{fmt(b)}</tspan>
                  </text>
                </g>
              ) : (
                series.map((s, j) => (
                  <g key={j} transform={"translate(0 " + ((long ? 38 : 11) + j * 19) + ")"}>
                    <rect
                      x={long ? 0 : 154}
                      width={((s.values[i] ?? 0) / max) * (long ? 340 : 202)}
                      height="10"
                      rx="1.5"
                      fill={palette[j]}
                    />
                    <text x="472" y="10" textAnchor="end" fill={palette[j]}>
                      {fmt(s.values[i])}
                    </text>
                  </g>
                ))
              )}
            </g>
          );
        })}
      </svg>
      {indices.length > 8 && (
        <button
          type="button"
          className="mt-3 min-h-10 text-sm font-medium text-rust underline underline-offset-4"
          aria-expanded={more}
          onClick={() => setMore(!more)}
        >
          {more ? "Mostrar menos" : "Mostrar los " + labels.length + " valores"}
        </button>
      )}
    </>
  );
}
