import NextLink from "next/link";
import { courses } from "@/lib/courses";
import { profilePreviewLimit, talks } from "@/lib/profile-resources";
import { pucpTeaching, type TeachingRole } from "@/lib/pucp-teaching";

type Entry = { title: string; institution: string; href?: string; role: TeachingRole; periods: string[] };

const teaching: Entry[] = [
  {
    title: "Políticas públicas en la era de la inteligencia artificial",
    institution: "Universidad del Pacífico",
    role: "Clases",
    periods: ["2026", "2025"]
  },
  ...courses.map((c): Entry => ({
    title: c.title, institution: c.institution, href: c.href, role: "Clases", periods: [String(c.year)]
  })),
  ...pucpTeaching.map(([title, role, terms]): Entry => ({
    title, institution: "PUCP", role, periods: [...terms]
  }))
];
const years = [...new Set(teaching.flatMap((e) => e.periods.map((p) => +p.slice(0, 4))))].sort((a, b) => b - a);
const linkStyle = "font-medium text-rust underline decoration-rust/40 underline-offset-4 hover:decoration-current";

function inPeriod(from: number, to: number) {
  return teaching.flatMap((e) => {
    const periods = e.periods.filter((p) => +p.slice(0, 4) >= from && +p.slice(0, 4) <= to);
    return periods.length ? [{ ...e, periods }] : [];
  }).sort((a, b) => Number(b.periods[0].slice(0, 4)) - Number(a.periods[0].slice(0, 4))
    || Number(Boolean(b.href)) - Number(Boolean(a.href))
    || a.title.localeCompare(b.title, "es"));
}

function EntryTitle({ entry }: { entry: Entry }) {
  return <>{entry.href ? <a href={entry.href} className={linkStyle}>{entry.title}</a> : entry.title} ({entry.institution})</>;
}

function History() {
  return <div className="divide-y divide-border border-y border-border">
    {years.map((year) => {
      const entries = inPeriod(year, year);
      return <details key={year} open={year === years[0]} className="py-3">
        <summary className="cursor-pointer font-medium text-ink">{year}</summary>
        {(["Clases", "Asesorías", "Prácticas"] as const).map((role) => {
          const rows = entries.filter((entry) => entry.role === role);
          if (!rows.length) return null;
          return <div key={role} className="mt-5">
            <h4 className="text-sm font-semibold text-ink">{role}</h4>
            <ul className="mt-1 divide-y divide-border">{rows.map((e) => (
              <li key={e.institution + e.title} className="py-2 text-sm leading-6 text-ink/80">
                <EntryTitle entry={e} />
                {e.periods.some((p) => p.includes("-")) && <span className="block text-xs text-muted">{e.periods.join(", ")}</span>}
              </li>
            ))}</ul>
          </div>;
        })}
      </details>;
    })}
  </div>;
}

export function ProfileTeaching({ recent = false }: { recent?: boolean }) {
  const year = Number(new Intl.DateTimeFormat("es-PE", { year: "numeric", timeZone: "America/Lima" }).format(new Date()));
  const entries = recent ? inPeriod(year - 2, year).filter((e) => e.role === "Clases") : [];
  const talksInPeriod = recent ? talks.filter((t) => t.year >= year - 2 && t.year <= year) : talks;
  const heading = recent ? "mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted/90" : "text-lg font-medium text-ink";
  const Title = recent ? "h2" : "h3";
  const panel = "scroll-mt-24 bg-canvas p-6 md:p-8";
  const row = "py-4 text-sm leading-6 text-ink/75 first:pt-0 last:pb-0";
  return <>
    <article id="docencia" aria-labelledby="docencia-titulo" className={panel}>
      <Title id="docencia-titulo" className={heading}>Docencia</Title>
      <div id="cursos-y-clases" className="mt-7 scroll-mt-24">
        {recent ? <>
          {entries.length ? <ul className="divide-y divide-border">{entries.slice(0, profilePreviewLimit).map((e) => (
            <li key={e.institution + e.title} className={row}><EntryTitle entry={e} /></li>
          ))}</ul> : <p className="text-sm text-muted">No hay cursos registrados en los últimos tres años.</p>}
          <NextLink href="/cv#docencia" className="mt-5 inline-block text-sm font-medium text-rust hover:underline">Ver historial docente</NextLink>
        </> : <History />}
      </div>
    </article>
    <article id="ponencias" aria-labelledby="ponencias-titulo" className={panel}>
      <Title id="ponencias-titulo" className={heading}>Ponencias</Title>
      <ul className="mt-7 divide-y divide-border">{(recent ? talksInPeriod.slice(0, profilePreviewLimit) : talksInPeriod).map((t) => (
        <li key={t.href} className={row}><a href={t.href} className={linkStyle}>{t.title}</a> ({t.context})</li>
      ))}</ul>
      {!talksInPeriod.length && <p className="text-sm text-muted">No hay ponencias registradas en este periodo.</p>}
      {talks.length > profilePreviewLimit && <NextLink href="/cv/ponencias" className="mt-5 inline-block text-sm font-medium text-rust hover:underline">Ver todas las ponencias</NextLink>}
    </article>
  </>;
}
