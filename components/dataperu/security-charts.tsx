"use client";

import { useState } from "react";
import NextLink from "next/link";
import type { SecurityChartData as Chart, SecurityReport } from "@/lib/seguridad";
import { Exhibit, fmt, palette, Picker, type Source } from "./exhibit";
import { HomicideMethods, MonthlyHomicides } from "./homicides";
import { Contributions } from "./security-lab";
import { Budget, Fleet, Pyramid, Waffle, Week } from "./security-specials";
import { Bars, Trend } from "./series";

function Patterns({ chart, source }: { chart: Chart; source: Source }) {
  const [index, setIndex] = useState(0);
  const rows = Object.entries(chart.areas!)
    .map(([area, values]) => ({ area, values: values[index].map((v) => v!) }))
    .sort((a, b) => b.values.at(-1)! - a.values.at(-1)!);
  const label = chart.series[index].name;
  return (
    <Exhibit
      title="Seguridad en las ciudades"
      context={label + " · 2014 a 2025 · Porcentaje"}
      source={source}
      insight={
        <>
          En 2025, el valor más alto se registró en {rows[0].area} ({fmt(rows[0].values.at(-1)!)} %) y el más
          bajo en {rows.at(-1)!.area} ({fmt(rows.at(-1)!.values.at(-1)!)} %).
        </>
      }
      method="Escala común de 0 a 100 %. ENAPRES: población urbana de 15 años o más. ENAHO: confianza desde los 18 años. Algunas estimaciones regionales son referenciales. La victimización incluye tentativas de extorsión desde 2024."
      controls={
        <Picker label="Indicador" options={chart.series.map((s) => s.name)} value={index} onChange={setIndex} />
      }
      rows={[[label, ...chart.labels], ...rows.map((r) => [r.area, ...r.values])]}
    >
      <svg
        viewBox="0 0 462 786"
        role="img"
        aria-label={label + " por territorio"}
        fontSize="12"
        className="w-full"
        fill="#203732"
      >
        {rows.map(({ area, values }, i) => (
          <g key={area} transform={"translate(" + ((i % 3) * 154 + 1) + " " + Math.floor(i / 3) * 87 + ")"}>
            <text y="13">{area.replace("Metropolitana", "Metrop.")}</text>
            <text x="144" textAnchor="end" y="13" fill={palette[index]}>
              {fmt(values.at(-1)!)}
            </text>
            <path d="M0 23H144M0 48H144M0 73H144" stroke="#dae3de" />
            <polyline
              points={values.map((v, k) => k * 13 + "," + (73 - v * 0.5)).join(" ")}
              stroke={palette[index]}
              strokeWidth="1.9"
              fill="none"
            />
            <circle cx="143" cy={73 - values.at(-1)! * 0.5} r="2.5" fill={palette[index]} />
          </g>
        ))}
      </svg>
    </Exhibit>
  );
}

function observation(chart: Chart, id: string) {
  const [series] = chart.series;
  const entries = series.values.flatMap((value, i) =>
    value == null ? [] : [{ value, label: chart.labels[i] }]
  );
  if (!entries.length) return "Sin datos para este ámbito.";
  const high = entries.reduce((a, b) => (a.value >= b.value ? a : b));
  const last = entries.at(-1)!;
  const previous = entries.at(-2);
  const unit = chart.unit === "%" ? " %" : "";
  const stat = (value: string, text: string) => (
    <>
      <strong className="block text-3xl font-medium tracking-tight text-[#176659]">{value}</strong>
      {text}
    </>
  );
  switch (id) {
    case "5-0":
      return stat("S/ " + fmt(series.values[2]), "quedaban por ejecutar al cierre de noviembre.");
    case "7-0":
      return stat(fmt(series.values[2]), "conflictos se clasificaron como de alto riesgo.");
    case "3-0":
      return stat(
        fmt(series.values[0]! - series.values[1]!),
        "denuncias menos que en el mismo periodo de 2025."
      );
    case "6-0":
      return stat(fmt(last.value) + " %", "de las comisarías contaban con mantenimiento preventivo.");
    case "0-0":
      return stat(
        fmt(chart.series[1].values[0]) + " %",
        "de la población urbana de 15 años o más fue víctima de un delito en 2025."
      );
  }
  if (chart.kind === "line" && previous) {
    return stat(
      fmt(last.value) + unit,
      (chart.series.length > 1 ? series.name + " · " : "") +
        last.label +
        " frente a " +
        fmt(previous.value) +
        unit +
        " en " +
        previous.label +
        "."
    );
  }
  return stat(fmt(high.value) + unit, high.label + (chart.series.length > 1 ? " · " + series.name : ""));
}

const specialized: Record<string, number[]> = {
  "5-1": [2, 3],
  "3-6": [11, 12],
  "1-1": [1],
  "6-2": [3],
  "2-0": [1]
};
export function SecurityCharts({ report }: { report: SecurityReport & { source: string } }) {
  const { id, charts } = report;
  const [area, setArea] = useState("");
  const source = { name: "Mininter", url: report.source };
  if (id === "3-5")
    return (
      <>
        <HomicideMethods chart={charts[1]} source={source} />
        <MonthlyHomicides chart={charts[0]} methods={charts[2]} source={source} />
      </>
    );
  const regular = charts.filter((_, i) => !specialized[id]?.includes(i));
  const regional = regular.filter((c) => c.areas);
  const names = ["Perú", ...Object.keys(regional[0]?.areas ?? {}).sort((a, b) => a.localeCompare(b, "es"))];
  const national = regular.filter((c) => !c.areas);
  function figure(c: Chart, compact = false) {
    const region = c.areas && area ? area : id === "2-1" ? "Apurímac" : "Perú";
    const series = c.areas?.[area] ? c.series.map((s, i) => ({ ...s, values: c.areas![area][i] })) : c.series;
    const chart = { ...c, series };
    const budget = c.kind === "bars" && series[0].name === "Presupuesto modificado";
    const unit = c.unit === "%" ? "Porcentaje" : c.unit;
    const method = budget
      ? "La marca verde indica el presupuesto modificado y la barra terracota, el gasto devengado. El porcentaje divide gasto entre presupuesto."
      : id === "3-7"
        ? "SIDPOL por fecha del hecho. Las tasas se muestran con el redondeo publicado."
        : id === "1-0"
          ? "Desde 2024, la victimización incluye los intentos de extorsión."
          : c.kind === "line"
            ? "Valores por periodo. Los espacios en la serie corresponden a periodos sin cifra publicada."
            : "Valores publicados por categoría. Los grupos pueden coincidir y se muestran por separado.";
    return (
      <Exhibit
        key={c.title}
        title={c.title}
        context={region + " · " + unit}
        compact={compact}
        source={source}
        legend={series.map((s) => s.name).join(" / ") + " · " + report.period}
        method={method + " " + report.period}
        insight={!compact && observation(chart, id)}
        rows={[
          [region + " · " + unit, ...series.map((s) => s.name)],
          ...c.labels.map((l, i) => [l, ...series.map((s) => s.values[i])])
        ]}
      >
        {c.kind === "line" ? <Trend chart={chart} /> : <Bars chart={chart} />}
      </Exhibit>
    );
  }
  const lead = !["5-1", "3-6", "1-1", "2-0", "6-2", "3-7"].includes(id);
  function group(list: Chart[], featured: boolean) {
    if (!list.length) return null;
    const start = featured || list.length === 1;
    return (
      <>
        {start && figure(list[0])}
        <div className="grid items-start gap-x-14 gap-y-12 md:grid-cols-2">
          {list.slice(+start).map((c) => figure(c, true))}
        </div>
      </>
    );
  }
  return (
    <>
      {id === "5-1" && (
        <Budget chart={charts[3]} source={source} benchmark={charts[0].series[0].values.at(-1)!} />
      )}
      {id === "3-7" && <Contributions counts={charts[0]} source={source} />}
      {id === "3-6" && <Week chart={charts[11]} other={charts[12]} source={source} />}
      {id === "1-1" && <Waffle chart={charts[1]} source={source} />}
      {id === "2-0" && <Pyramid chart={charts[1]} source={source} />}
      {id === "6-2" && <Fleet chart={charts[3]} source={source} />}
      {regional.length > 0 && (
        <>
          <div className="mb-7 max-w-xs">
            <Picker
              label="Ámbito"
              options={names}
              value={area ? names.indexOf(area) : 0}
              onChange={(i) => setArea(i ? names[i] : "")}
            />
          </div>
          {group(regional, lead)}
          {id === "1-0" && <Patterns chart={charts[0]} source={source} />}
          {id === "3-7" && (
            <NextLink
              className="mt-6 inline-block text-rust underline underline-offset-4"
              href="/dataperu/seguridad#posiciones"
            >
              Ver posiciones por cantidad y tasa
            </NextLink>
          )}
          {national.length > 0 && <h3 className="mb-6 mt-12 text-2xl font-medium">Cifras nacionales</h3>}
        </>
      )}
      {group(national, !regional.length && lead)}
    </>
  );
}
