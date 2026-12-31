"use client";

import NextLink from "next/link";
import { useState } from "react";
import { Peru, simple } from "./peru";
import { Picker } from "./exhibit";
import type { DepartmentProfile } from "@/lib/dataperu-departments";

const metrics = [
  ["investmentExecutionPercent", "Ejecución de la inversión", "MEF"],
  ["budgetExecutionPercent", "Ejecución del presupuesto total", "MEF"],
  ["pimPerCapita", "Presupuesto por habitante", "MEF e INEI"],
  ["internetPercent", "Municipalidades con internet", "RENAMU"],
  ["updatedTransparencyPercent", "Portal de transparencia actualizado", "RENAMU"],
  ["concertedPlanPercent", "Plan de desarrollo concertado", "RENAMU"]
] as const;
type Values = Pick<DepartmentProfile, (typeof metrics)[number][0]>;
export type Place = Values & Pick<DepartmentProfile, "code" | "name" | "municipalities">;
const link = "text-sm font-medium underline decoration-current/40 underline-offset-4 hover:text-rust";
const shades = ["#e4f0e9", "#beded0", "#7ab8a2", "#317963", "#104f45"];

export function AtlasPreview({
  departments,
  reference,
  region,
  choose
}: {
  departments: Place[];
  reference: Values;
  region: Place;
  choose: (region: Place) => void;
}) {
  const [indicator, setIndicator] = useState(0);
  const [map, setMap] = useState(false);
  const [key, , source] = metrics[indicator];
  const money = key === "pimPerCapita";
  const format = (v: number) =>
    (money ? "S/ " : "") + v.toLocaleString("es-PE", { maximumFractionDigits: 1 }) + (money ? "" : " %");
  const ranked = [...departments].sort((a, b) => b[key] - a[key]);
  const position = 1 + ranked.filter((d) => d[key] > region[key]).length;
  const getPlace = (name: string) => departments.find((d) => simple(d.name) === simple(name))!;
  const tone = (d: Place) => Math.min(4, Math.floor(ranked.filter((v) => v[key] < d[key]).length / 5));
  const delta = +(region[key] - reference[key]).toFixed(1);
  return (
    <section
      id="atlas"
      className="scroll-mt-20 grid items-center gap-8 rounded-2xl bg-[#eff4ef] p-5 sm:p-9 lg:grid-cols-[.85fr_1.15fr] lg:gap-14 lg:p-12"
    >
      <div className="min-w-0">
        <h2 className="text-3xl font-medium tracking-[-.045em] sm:text-4xl">Atlas departamental</h2>
        <div className="mt-6 grid gap-4">
          <Picker
            label="Elige un departamento"
            options={departments.map((d) => d.name)}
            value={departments.indexOf(region)}
            onChange={(i) => choose(departments[i])}
          />
          <Picker
            label="Indicador municipal"
            options={metrics.map((m) => m[1])}
            value={indicator}
            onChange={setIndicator}
          />
        </div>
        <div aria-live="polite" className="mt-6 tabular-nums">
          <p className="text-4xl font-medium tracking-tight text-[#155849]">{format(region[key])}</p>
          <p className="mt-3 leading-7">
            {region.name} ocupa el puesto {position} de {departments.length}.{" "}
            {delta === 0
              ? "La cifra coincide con el valor nacional"
              : "Está " +
                (money ? format(Math.abs(delta)) : Math.abs(delta) + (Math.abs(delta) === 1 ? " punto porcentual" : " puntos porcentuales")) +
                " por " +
                (delta > 0 ? "encima" : "debajo") +
                " del valor nacional"}{" "}
            ({format(reference[key])}).
          </p>
          <p className="mt-2 text-sm text-muted">
            {source} · 2025 · {region.municipalities} municipalidades
          </p>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <NextLink
            prefetch={false}
            href={"/dataperu/departamentos/" + region.code}
            className="rounded-full bg-ink px-5 py-3 text-sm font-medium text-white"
          >
            Ver perfil de {region.name}
          </NextLink>
          <NextLink prefetch={false} href="/dataperu/departamentos" className={link}>
            Abrir el atlas
          </NextLink>
        </div>
      </div>
      <div className="min-w-0">
        <div className="mb-5 flex gap-6 border-b border-ink/20">
          {["Departamentos", "Mapa"].map((label, i) => (
            <button
              key={label}
              className="border-b-2 border-transparent py-2 text-sm font-medium aria-pressed:border-rust aria-pressed:text-rust"
              aria-pressed={map === !!i}
              onClick={() => setMap(!!i)}
            >
              {label}
            </button>
          ))}
        </div>
        {map ? (
          <div className="mx-auto max-w-[305px]">
            <Peru
              selected={region.name}
              choose={(s) => choose(getPlace(s))}
              color={(s) => shades[tone(getPlace(s))]}
              caption={(s) => getPlace(s).name + ": " + format(getPlace(s)[key])}
            />
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-1 sm:grid-cols-5">
            {ranked.map((d) => (
              <button
                type="button"
                key={d.code}
                aria-pressed={region === d}
                onClick={() => choose(d)}
                className="flex min-h-16 flex-col items-center justify-center rounded-md p-1 hover:ring-1 hover:ring-ink aria-pressed:ring-2 aria-pressed:ring-rust aria-pressed:ring-offset-1 sm:min-h-[74px]"
                style={{ background: shades[tone(d)], color: tone(d) > 2 ? "white" : "#13352d" }}
              >
                <span className="text-xs leading-tight">{d.name}</span>
                <span className="mt-1 text-sm font-semibold tabular-nums">{format(d[key])}</span>
              </button>
            ))}
          </div>
        )}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <span className="flex items-center gap-1 text-xs">
            Menor{" "}
            {shades.map((shade) => (
              <span className="h-3 w-4 border border-ink/10" key={shade} style={{ background: shade }} />
            ))}{" "}
            Mayor
          </span>
          <NextLink className={link} href="/dataperu/mapa" prefetch={false}>
            Mapa de gestión e inversión
          </NextLink>
        </div>
      </div>
    </section>
  );
}
