import NextLink from "next/link";
import { pucpTeaching } from "@/lib/pucp-teaching";
import { profilePreviewLimit, profileResourceGroups } from "@/lib/profile-resources";

function CourseList({ from, to, compact = false }: { from: number; to: number; compact?: boolean }) {
  return (["Clases", "Asesorías", "Prácticas"] as const).map((role) => {
    const entries = pucpTeaching.flatMap(([title, kind, terms]) => {
      const matching = terms.filter((term) => +term.slice(0, 4) >= from && +term.slice(0, 4) <= to);
      return kind === role && matching.length ? [{ title, matching }] : [];
    }).sort((a, b) => a.title.localeCompare(b.title, "es"));
    if (!entries.length) return null;
    return <div key={role} className="mt-5">
      <h4 className="text-sm font-semibold text-ink">{role}</h4>
      <ul className="mt-1 divide-y divide-border">{entries.map(({ title, matching }) => (
        <li key={title} className="flex flex-wrap items-baseline justify-between gap-x-4 py-2 text-sm text-ink/80">
          <span>{title}</span><span className="text-xs text-muted">{compact ? [...new Set(matching.map((t) => t.slice(0, 4)))].join(", ") : matching.join(", ")}</span>
        </li>
      ))}</ul>
    </div>;
  });
}

export function ProfileTeaching({ recent = false }: { recent?: boolean }) {
  const year = Number(new Intl.DateTimeFormat("es-PE", { year: "numeric", timeZone: "America/Lima" }).format(new Date()));
  const first = year - 2;
  const years = [...new Set(pucpTeaching.flatMap(([, , terms]) => terms.map((t) => +t.slice(0, 4))))].sort((a, b) => b - a);
  return (
    <div className="space-y-10">
      <section id="docencia" aria-labelledby="docencia-titulo" className="scroll-mt-24 border-t border-border pt-8">
        <h2 id="docencia-titulo" className="text-3xl font-medium tracking-tight text-ink">{recent ? "Docencia reciente" : "Docencia"}</h2>
        <div className="mt-6 grid gap-8 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h3 className="text-lg font-medium text-ink">Pontificia Universidad Católica del Perú</h3>
            {recent ? <>
              <p className="mt-1 text-sm text-muted">{first}–{year}</p>
              {years.some((y) => y >= first && y <= year)
                ? <CourseList from={first} to={year} compact />
                : <p className="mt-3 text-sm text-muted">No hay cursos registrados en este periodo.</p>}
              <NextLink href="/cv#docencia" className="mt-5 inline-block font-medium text-rust hover:underline">Ver historial docente</NextLink>
            </> : <div className="mt-4 divide-y divide-border border-y border-border">
              {years.map((y) => <details key={y} open={y === years[0]} className="py-3">
                <summary className="cursor-pointer font-medium text-ink">{y}</summary>
                <CourseList from={y} to={y} />
              </details>)}
            </div>}
          </div>
          <ResourceList index={0} from={recent ? first : undefined} to={year} />
        </div>
      </section>
      <ResourceList index={1} from={recent ? first : undefined} to={year} />
    </div>
  );
}

function ResourceList({ index, from, to }: { index: number; from?: number; to: number }) {
  const group = profileResourceGroups[index];
  const entries = group.entries.filter((entry) => from === undefined || (entry.year >= from && entry.year <= to));
  if (!entries.length) return null;
  const Heading = index === 0 ? "h3" : "h2";
  return <section id={group.id} aria-labelledby={group.id + "-titulo"} className="h-fit scroll-mt-24 rounded-md border border-border bg-canvas p-6">
    <Heading id={group.id + "-titulo"} className="text-lg font-medium text-ink">{index === 0 ? "Clases con presentación" : group.heading}</Heading>
    <ul className="mt-4 space-y-4">{(from !== undefined && index === 1 ? entries.slice(0, profilePreviewLimit) : entries).map((entry) => <li key={entry.href}>
      <a href={entry.href} className="font-medium text-rust underline underline-offset-4">{entry.title}</a>
      <p className="mt-1 text-sm text-muted">{entry.context} · {entry.year}</p>
    </li>)}</ul>
    {group.entries.length > profilePreviewLimit && <NextLink href={group.href} className="mt-4 inline-block text-rust">{group.more}</NextLink>}
  </section>;
}
