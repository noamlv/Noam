"use client";

import { useState } from "react";
import { facilities, medals, quarters, participation2025 } from "@/data/processed/ipd-deporte.json";
import { Exhibit, fmt, ipd, palette, percent, Picker, signed } from "@/components/dataperu/exhibit";
import { Peru, simple } from "@/components/dataperu/peru";
import { Trend } from "@/components/dataperu/series";

const medalOptions = [
  ["total", "Total", "#19685d"],
  ["gold", "Oro", "#b77e13"],
  ["silver", "Plata", "#57769a"],
  ["bronze", "Bronce", "#b64f2d"]
] as const;

export function MedalChart() {
  const [choice, setChoice] = useState(0);
  const [key, label, color] = medalOptions[choice];
  const [year, setYear] = useState(medals.years.length - 1);
  const max = Math.max(...medals[key]);
  return (
    <Exhibit
      title="Medallas internacionales"
      context="Competencias de 2020 a 2025"
      source={ipd}
      insight={
        <>
          <strong className="block text-5xl font-medium tracking-tight text-[#166b5e]">
            {fmt(medals[key][year])}
          </strong>
          <p className="mt-3">
            {label === "Total" ? "Medallas" : "Medallas de " + label.toLowerCase()} en {medals.years[year]}
            {year > 0
              ? " (" +
                signed(medals[key][year] - medals[key][year - 1]) +
                " frente a " +
                medals.years[year - 1] +
                ")"
              : ""}
            .
          </p>
          <p className="mt-4">
            En 2025, Perú ganó 350 medallas más que en 2024. Las de oro explican 183 de ese aumento.
          </p>
        </>
      }
      controls={<Picker label="Año" options={medals.years.map(String)} value={year} onChange={setYear} />}
      method="El IPD incluye competencias con y sin financiamiento del instituto. El total suma medallas de oro, plata y bronce, no deportistas."
      rows={[
        ["Año", "Oro", "Plata", "Bronce", "Total"],
        ...medals.years.map((v, i) => [v, medals.gold[i], medals.silver[i], medals.bronze[i], medals.total[i]])
      ]}
      legend={choice ? label : "De abajo arriba: oro, plata y bronce"}
    >
      <div role="group" aria-label="Tipo de medalla" className="mb-5 flex flex-wrap gap-1 text-sm">
        {medalOptions.map(([, text, tone], i) => (
          <button
            key={i}
            onClick={() => setChoice(i)}
            aria-pressed={i === choice}
            className="flex min-h-11 items-center gap-2 rounded-full px-3 aria-pressed:bg-ink aria-pressed:text-white"
          >
            <span className="size-2.5 rounded-full" style={{ background: tone }} />
            {text}
          </button>
        ))}
      </div>
      <svg
        viewBox="0 0 456 258"
        className="w-full"
        role="img"
        aria-label={"Medallas por año: " + label}
        fill="#16342e"
        fontSize="14"
      >
        {medals.years.map((v, i) => {
          const h = 190 / max;
          return (
            <g
              key={v}
              className="cursor-pointer"
              transform={"translate(" + (i * 76 + 38) + " 0)"}
              textAnchor="middle"
              onClick={() => setYear(i)}
            >
              <rect x="-36" width="72" height="258" fill={year === i ? "#ebf2ee" : "transparent"} rx="6" />
              {(choice ? [medalOptions[choice]] : medalOptions.slice(1)).map(([k, name, tone], j) => {
                const size = medals[k][i] * h,
                  end = 226 - h * (j === 0 ? 0 : medals.gold[i] + (j === 2 ? medals.silver[i] : 0));
                return (
                  <g key={k}>
                    <rect x="-27" y={end - size} height={size} width="54" fill={tone}>
                      <title>{name + ": " + fmt(medals[k][i])}</title>
                    </rect>
                    {!choice && size > 21 && (
                      <text y={end - size / 2 + 5} fill="white" fontSize="13">
                        {medals[k][i]}
                      </text>
                    )}
                  </g>
                );
              })}
              <text y={215 - h * medals[key][i]} fill={choice ? color : "#14342c"} fontWeight="600">
                {fmt(medals[key][i])}
              </text>
              <text y="247">{v}</text>
            </g>
          );
        })}
      </svg>
    </Exhibit>
  );
}

const colors = ["#d8eee3", "#94ccb7", "#4a9987", "#196952", "#103e35"];
const names = Object.keys(facilities.regions);
export function FacilitiesChart() {
  const [type, setType] = useState(0);
  const [place, setPlace] = useState(names.indexOf("Arequipa"));
  const rows = Object.entries(facilities.regions)
    .map(([region, values]) => ({ region, n: values[type] }))
    .sort((a, b) => (b.n ?? -1) - (a.n ?? -1));
  const max = rows[0].n!,
    history = facilities.history[type];
  const types = facilities.types.map((t, i) => (i ? t : "Todas las instalaciones"));
  const current = rows.find((r) => r.region === names[place])!;
  const byName = new Map(rows.map((r) => [simple(r.region), r]));
  const thresholds = [0, 0.05, 0.15, 0.35, 0.65].map((n) => Math.ceil(n * max));
  return (
    <>
      <Exhibit
        title="Instalaciones por departamento"
        context={types[type] + " · 2025"}
        source={ipd}
        method="Instalaciones administradas por municipalidades. Se ordenan los conteos de cada tipo y se divide la suma de los dos mayores entre el total nacional publicado. Cartografía referencial del INEI."
        insight={
          <>
            <strong className="block text-4xl font-medium tracking-tight text-[#12675b]">
              {fmt(current.n)}
            </strong>
            <p className="mt-2">
              {current.region}
              {current.n != null && " · " + percent(current.n, history.at(-1)!) + " del total"}
            </p>
            <p className="mt-4">
              {rows[0].region} y {rows[1].region} reúnen el {percent(max + rows[1].n!, history.at(-1)!)} del
              total nacional.
            </p>
          </>
        }
        controls={
          <>
            <Picker label="Tipo de instalación" value={type} options={types} onChange={setType} />
            <Picker label="Departamento" value={place} options={names} onChange={setPlace} />
          </>
        }
        rows={[["Departamento", types[type] + " · 2025"], ...rows.map((r) => [r.region, r.n])]}
        legend={"De claro a oscuro, desde " + thresholds.join(", ") + ". Gris: sin cifra."}
      >
        <Peru
          selected={names[place]}
          choose={(name) => setPlace(names.indexOf(byName.get(simple(name))!.region))}
          caption={(name) => name + ": " + fmt(byName.get(simple(name))!.n)}
          color={(name) => {
            const v = byName.get(simple(name))?.n;
            return v == null ? "#ccc" : colors[thresholds.filter((t) => v >= t).length - 1];
          }}
        />
        <div className="mt-5 flex flex-wrap justify-center gap-3 text-xs">
          <span>Desde</span>
          {thresholds.map((n, i) => (
            <span key={i} className="flex items-center gap-1">
              <span className="size-3" style={{ background: colors[i] }} />
              {fmt(n)}
            </span>
          ))}
          {rows.some((r) => r.n === null) && <span>Gris: sin cifra</span>}
        </div>
      </Exhibit>
      <Exhibit
        title="Evolución nacional"
        context={types[type] + " · Perú"}
        source={ipd}
        insight={"De " + fmt(history[0]) + " instalaciones en 2021 a " + fmt(history.at(-1)!) + " en 2025."}
        method="Total nacional publicado por el IPD en cada año para el tipo de instalación elegido."
        rows={[["Año", types[type]], ...facilities.years.map((y, i) => [y, history[i]])]}
      >
        <Trend
          chart={{
            title: types[type],
            unit: "instalaciones",
            kind: "line",
            labels: facilities.years.map(String),
            series: [{ name: types[type], values: history }]
          }}
        />
      </Exhibit>
    </>
  );
}

export function Campaigns({ health = false }: { health?: boolean }) {
  const a = quarters.map((q) => (health ? q.health : q.previous)),
    b = quarters.map((q) => (health ? q.evaluations : q.participants));
  const max = Math.max(...a, ...b, ...(health ? quarters.map((q) => q.visits) : []));
  const titles = health ? ["Salud", "Evaluaciones"] : ["2025", "2026"];
  return (
    <Exhibit
      title={health ? "Salud de los deportistas" : "Participación en campañas deportivas del IPD"}
      context={health ? "Atenciones biomédicas · 2026" : "Participantes por trimestre · 2025 y 2026"}
      insight={
        health
          ? "En el tercer trimestre hubo 13,506 atenciones, 692 más que en el primero."
          : "La participación creció en los dos primeros trimestres de 2026. Entre julio y septiembre cayó un 15.5 % frente a 2025. Lima Metropolitana concentró el 88.8 % de los participantes en ese trimestre."
      }
      method={
        health
          ? "Las atenciones suman consultas de salud y evaluaciones. Una persona puede recibir varias atenciones."
          : "Comparación del mismo trimestre en cada año. No se suman participantes de trimestres distintos."
      }
      source={ipd}
      rows={[
        ["Trimestre", ...titles, ...(health ? ["Total"] : ["Cambio"])],
        ...quarters.map((q, i) => [q.period, a[i], b[i], health ? q.visits : b[i] - a[i]])
      ]}
      legend={titles.join(" / ")}
    >
      <svg
        viewBox="0 0 444 234"
        className="w-full"
        role="img"
        aria-label={titles.join(" y ") + " por trimestre"}
        fontSize="14"
        fill="#16362f"
      >
        {titles.map((t, i) => (
          <text key={t} x={i * 134} y="16" fill={palette[i]}>
            {i ? "● " : "○ "}
            {t}
          </text>
        ))}
        {quarters.map((q, i) => {
          const x = (a[i] * 320) / max,
            y = (b[i] * 320) / max;
          return (
            <g key={i} transform={"translate(0 " + (i * 67 + 41) + ")"}>
              <text y="10">{q.period}</text>
              <text x="443" y="10" textAnchor="end">
                {fmt(a[i])} / {fmt(b[i])}
              </text>
              {health ? (
                <>
                  <rect y="22" width={x} height="13" fill={palette[0]} />
                  <rect x={x} y="22" width={y} height="13" fill={palette[1]} />
                </>
              ) : (
                <>
                  <line x1={x} x2={y} y1="30" y2="30" stroke="#8ba8a1" strokeWidth="3" />
                  <circle cx={x} cy="30" r="6" fill="white" stroke={palette[0]} strokeWidth="2" />
                  <circle cx={y} cy="30" r="5" fill={palette[1]} />
                </>
              )}
              <text x="443" y="35" fontWeight="600" textAnchor="end">
                {health ? fmt(q.visits) : signed(b[i] - a[i])}
              </text>
            </g>
          );
        })}
      </svg>
    </Exhibit>
  );
}

export function ParticipationComparison() {
  const { columns, regions, activities } = participation2025;
  const [mode, setMode] = useState(0);
  const [index, change] = useState(1);
  const col = index + 1;
  const rows = Object.entries(mode ? activities : regions)
    .filter(([name]) => name !== "Perú")
    .map(([name, q]) => ({
      name,
      count: q[col],
      total: q[0]!,
      share: q[col] == null ? null : q[col]! / q[0]!
    }))
    .sort((a, b) => (b.share ?? -1) - (a.share ?? -1));
  const baseline = regions.Perú[col] / regions.Perú[0];
  return (
    <Exhibit
      title="Cómo cambia la participación"
      context={columns[col] + " · 2025"}
      source={ipd}
      controls={
        <>
          <Picker label="Comparar por" options={["Región", "Actividad"]} value={mode} onChange={setMode} />
          <Picker label="Grupo" options={columns.slice(1, 7)} value={index} onChange={change} />
        </>
      }
      insight={
        <>
          <strong className="block text-4xl font-medium tracking-tight text-[#12675b]">
            {percent(regions.Perú[col], regions.Perú[0])}
          </strong>
          del total nacional. En {rows[0].name}, el grupo representa {percent(rows[0].count!, rows[0].total)} de
          la participación ({fmt(rows[0].count)} de {fmt(rows[0].total)}).
        </>
      }
      method="Participantes del grupo sobre el total de cada región o actividad. La referencia nacional pondera por participantes. Edad y sexo se publican por separado; los porcentajes no miden la práctica deportiva en toda la población."
      rows={[
        [mode ? "Actividad" : "Región", columns[col], "Participantes", "Porcentaje"],
        ...rows.map((r) => [r.name, r.count, r.total, r.share === null ? null : +(100 * r.share).toFixed(2)])
      ]}
    >
      <svg
        viewBox={"0 0 448 " + (rows.length * 26 + 48)}
        className="mx-auto w-full max-w-[535px]"
        role="img"
        aria-label={"Participación: " + columns[col]}
        fontSize="13"
        fill="#173628"
      >
        <text x="177" y="14">
          0 %
        </text>
        <text x="376" y="14" textAnchor="end">
          100 %
        </text>
        <path
          d={"M" + (178 + baseline * 196) + " 21v" + rows.length * 26}
          stroke="#964122"
          strokeDasharray="4 2"
        />
        {rows.map((r, i) => (
          <g key={i} transform={"translate(0 " + (37 + 26 * i) + ")"}>
            <text>{r.name.replace("Personas con discapacidad", "Con discapacidad")}</text>
            <path d="M178 -4H374" stroke="#bfd4c9" />
            {r.share !== null && <circle cx={178 + r.share * 196} cy="-4" r="5" fill={palette[0]} />}
            <text x="447" textAnchor="end">
              {r.share === null ? "Sin dato" : percent(r.count!, r.total)}
            </text>
          </g>
        ))}
      </svg>
      <p className="text-sm text-muted">La línea indica el porcentaje nacional.</p>
    </Exhibit>
  );
}
