"use client";

import { useState } from "react";
import { Exhibit, ipd, percent, Picker } from "@/components/dataperu/exhibit";
import { AthleteBreakdown } from "@/components/dataperu/athlete-breakdown";
import { AthleteRelationships } from "@/components/dataperu/athlete-relationships";
import type { AthleteRelationshipRow } from "@/lib/analysis-report";
import { padBySport2025, participation2025, support } from "@/data/processed/ipd-deporte.json";
import breakdowns from "@/data/processed/pad-breakdowns.json";

const number = new Intl.NumberFormat("es-PE");
const pct = new Intl.NumberFormat("es-PE", { style: "percent", maximumFractionDigits: 1 });

function Choices<T extends string>({
  label,
  options,
  current,
  onChange
}: {
  label: string;
  options: readonly T[];
  current: T;
  onChange: (option: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-1 text-sm">
      {options.map((option) => (
        <button
          key={option}
          aria-pressed={current === option}
          type="button"
          onClick={() => onChange(option)}
          className="min-h-11 rounded-full px-3.5 font-medium hover:bg-black/5 aria-pressed:bg-[#165e53] aria-pressed:text-white"
        >
          {option}
        </button>
      ))}
    </div>
  );
}

const programs = ["PAD y maratonistas", "Solo PAD"] as const;
type Group = { name: string; pad: number; total: number };
type Tile = Group & { x: number; y: number; w: number; h: number };

// Bisect the longer side near half of the athletes, not half of the organizations.
function tiles(rows: Group[], x = 0, y = 0, w = 500, h = 360): Tile[] {
  if (rows.length === 1) return [{ ...rows[0], x, y, w, h }];
  const sum = rows.reduce((acc, row) => acc + row.total, 0);
  let weight = rows[0].total,
    split = 1;
  while (split < rows.length - 1 && weight + rows[split].total / 2 < sum / 2) weight += rows[split++].total;
  const fraction = weight / sum;
  const dx = w >= h ? w * fraction : 0,
    dy = h > w ? h * fraction : 0;
  return [
    ...tiles(rows.slice(0, split), x, y, dx || w, dy || h),
    ...tiles(rows.slice(split), x + dx, y + dy, w - dx, h - dy)
  ];
}

export function Beneficiaries() {
  const [program, setProgram] = useState<(typeof programs)[number]>(programs[0]);
  const [name, select] = useState("Atletismo");
  const marathon = program === programs[0] ? support.marathon.at(-1)! : 0;
  const groups = Object.entries(padBySport2025)
    .map(([name, pad]) => ({ name, pad, total: pad + (name === "Atletismo" ? marathon : 0) }))
    .sort((a, b) => b.total - a.total);
  const current = groups.find((r) => r.name === name)!;
  const other = "Otras organizaciones deportivas";
  const labels = groups.map((r) => r.name);
  const total = support.pad.at(-1)! + marathon;
  return (
    <Exhibit
      title="Beneficiarios por federación en 2025"
      source={ipd}
      context={program}
      method="Cada rectángulo ocupa una superficie proporcional al número de beneficiarios. Los maratonistas se suman a atletismo. Otras organizaciones reúne varias entidades y no se considera una federación para el primer lugar."
      rows={[
        ["Organización", "PAD", "Maratonistas", "Beneficiarios"],
        ...groups.map((r) => [r.name, r.pad, r.total - r.pad, r.total])
      ]}
      insight={
        <>
          <p>
            {marathon
              ? "Atletismo encabeza la lista al sumar 20 maratonistas a los 25 deportistas del PAD."
              : "Bádminton encabeza el PAD con 40 deportistas, seguido de natación con 33."}
          </p>
          <p className="mt-5 text-3xl font-medium tracking-tight text-[#166b5e]">
            {current.total} de {total}
          </p>
          <p>
            {name} · {percent(current.total, total)}
          </p>
        </>
      }
      controls={
        <>
          <Choices label="Programas de apoyo" options={programs} current={program} onChange={setProgram} />
          <Picker
            label="Federación u organización"
            options={labels}
            value={labels.indexOf(name)}
            onChange={(i) => select(labels[i])}
          />
        </>
      }
    >
      <svg viewBox="0 0 500 360" className="w-full" aria-label={"Beneficiarios en 2025: " + program} role="img">
        {tiles(groups).map(({ name: label, x, y, w, h, total }, i) => {
          const text = label === other ? "Otras" : label;
          const size = Math.min(14, (w - 8) / (text.length * 0.55));
          return (
            <g
              key={label}
              transform={"translate(" + x + " " + y + ")"}
              className="cursor-pointer"
              onClick={() => select(label)}
            >
              <title>{label + ": " + total}</title>
              <rect
                width={w}
                height={h}
                fill={
                  label === name
                    ? "#aa472b"
                    : label === other
                      ? "#58696b"
                      : ["#0c4942", "#136959", "#326474", "#2b736a"][i % 4]
                }
                stroke="white"
                strokeWidth="2"
              />
              <g fill="white" textAnchor="middle">
                {size >= 11 && (
                  <text x={w / 2} y={h / 2 - 5} fontSize={size}>
                    {text}
                  </text>
                )}
                <text x={w / 2} y={h / 2 + (size >= 11 ? 15 : 6)} fontWeight="600" fontSize="16">
                  {total}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </Exhibit>
  );
}

const views = ["Federación", "Lugar de nacimiento", "Modalidad y año"] as const;
export function Funding({ rows }: { rows: AthleteRelationshipRow[] }) {
  const [view, setView] = useState<(typeof views)[number]>(views[0]);
  const territory = view === views[1];
  return (
    <div className="mt-10 border-t border-border pt-9">
      <h3 className="mb-3 text-2xl font-medium tracking-tight">Montos de apoyo económico</h3>
      <p className="mb-5 max-w-2xl text-sm leading-6 text-muted">
        De enero de 2013 a septiembre de 2025. Una persona puede recibir apoyo en varios meses.
      </p>
      <Choices label="Comparar montos por" options={views} current={view} onChange={setView} />
      {view === views[2] ? (
        <>
          <p className="mt-5 leading-7">
            PAD I y PAD II son niveles de apoyo. PNM corresponde al Programa Nacional de Maratonistas.
          </p>
          <AthleteRelationships rows={rows} />
        </>
      ) : (
        <div className="grid gap-x-14 lg:grid-cols-[0.7fr_1.3fr]">
          <p className="mt-6 max-w-lg text-lg leading-8">
            {territory
              ? "Entre quienes nacieron en el Perú, los mayores montos corresponden a Lima, Arequipa y Junín. El departamento indica dónde nació el deportista, no dónde entrenó."
              : "Atletismo recibió el mayor monto total. En promedio por registro, tabla superó a atletismo: S/ 1,858 frente a S/ 1,498."}
          </p>
          <AthleteBreakdown
            key={view}
            groups={territory ? breakdowns.birthplace : breakdowns.federation}
            label={territory ? "Departamento de nacimiento o exterior" : "Federación o asociación deportiva"}
            accent={territory ? "#506889" : "#227569"}
          />
        </div>
      )}
    </div>
  );
}

const areas = ["Región", "Ámbito de actividad"] as const;
const { regions, activities, columns } = participation2025;
const national = regions["Perú"];
type Distribution = (number | null)[];

function DistributionBars({
  row,
  indexes,
  title,
  color
}: {
  row: Distribution;
  indexes: number[];
  title: string;
  color: string;
}) {
  return (
    <figure>
      <figcaption className="mb-4 text-lg font-medium">{title}</figcaption>
      <ul className="space-y-4">
        {indexes.map((i) => {
          const n = row[i];
          const share = (n ?? 0) / row[0]!;
          return (
            <li key={i}>
              <div className="mb-2 flex flex-wrap justify-between gap-1 text-sm">
                <span>{columns[i]}</span>
                <span className="tabular-nums">
                  {n === null ? "Sin cifra" : number.format(n) + " · " + pct.format(share)}
                </span>
              </div>
              <div className="relative h-3 rounded-r-sm bg-[#e2eae6]" aria-hidden>
                <div
                  className="h-full rounded-r-sm"
                  style={{ width: 100 * share + "%", backgroundColor: color }}
                />
                {row !== national && (
                  <div
                    className="absolute -top-1 h-5 w-0.5 bg-ink ring-1 ring-white"
                    style={{ left: (100 * national[i]) / national[0] + "%" }}
                  />
                )}
              </div>
              {row !== national && (
                <span className="sr-only">Perú: {pct.format(national[i] / national[0])}</span>
              )}
            </li>
          );
        })}
      </ul>
    </figure>
  );
}

export function Participation() {
  const [area, setArea] = useState<(typeof areas)[number]>(areas[0]);
  const [choice, setChoice] = useState("Cusco");
  const byRegion = area === areas[0];
  const groups: Record<string, Distribution> = byRegion ? regions : activities;
  const row = groups[choice];
  const womenShare = row[2]! / row[0]!;
  const delta = (womenShare - national[2] / national[0]) * 100;
  return (
    <div className="mt-8 grid gap-9 lg:grid-cols-[0.76fr_1.24fr] lg:gap-16">
      <div>
        <Choices
          label="Comparar participantes por"
          options={areas}
          current={area}
          onChange={(option) => {
            if (area !== option) {
              setArea(option);
              setChoice(option === areas[0] ? "Cusco" : "Escolar");
            }
          }}
        />
        <select
          value={choice}
          onChange={(e) => setChoice(e.target.value)}
          aria-label={area}
          className="my-5 block w-full min-w-0 rounded-lg border border-border bg-white p-3"
        >
          {Object.keys(groups).map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
        <div aria-live="polite" aria-atomic="true">
          <p className="text-3xl font-medium tracking-tight tabular-nums">
            {number.format(row[0]!)} participantes
          </p>
          <p className="mt-3 leading-7">
            Las mujeres representaron el {pct.format(womenShare)}
            {row !== national
              ? `, ${Math.abs(delta).toFixed(1)} puntos porcentuales por ${delta > 0 ? "encima" : "debajo"} del promedio nacional (${pct.format(national[2] / national[0])}).`
              : " de la participación nacional."}
          </p>
        </div>
      </div>
      <div>
        <div className="grid gap-8 sm:grid-cols-2">
          <DistributionBars title="Sexo" row={row} indexes={[2, 1]} color="#19685d" />
          <DistributionBars title="Grupos de edad" row={row} indexes={[3, 4, 5, 6]} color="#aa492d" />
        </div>
        {row !== national && (
          <p className="mt-6 flex items-center gap-2 text-sm text-muted">
            <span className="h-4 w-0.5 bg-ink" aria-hidden />
            Porcentaje nacional
          </p>
        )}
      </div>
    </div>
  );
}
