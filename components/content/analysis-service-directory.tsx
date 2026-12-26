import NextLink from "next/link";
import { analysisNeedPaths, sectorAnalysisPaths, type AnalysisServiceEntry } from "@/lib/analysis-service-catalog";

function DirectoryGroup({ title, description, entries, targetPrefix }: { title: string; description: string; entries: AnalysisServiceEntry[]; targetPrefix: string }) {
  return (
    <section>
      <div className="border-b border-ink pb-5">
        <h2 className="text-2xl font-medium tracking-[-0.035em] text-ink">{title}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-ink/62">{description}</p>
      </div>
      <div className="divide-y divide-border">
        {entries.map((entry) => (
          <NextLink key={entry.slug} href={entry.href} data-analytics-event="cta_click" data-analytics-target={`${targetPrefix}:${entry.slug}`} className="group grid gap-2 py-5 sm:grid-cols-[minmax(0,0.72fr)_minmax(0,1fr)] sm:gap-4 sm:items-start">
            <span className="text-lg font-medium leading-6 tracking-tight group-hover:text-rust">{entry.title}</span>
            <span className="text-sm leading-6 text-ink/62">{entry.description}</span>
          </NextLink>
        ))}
      </div>
    </section>
  );
}

export function AnalysisServiceDirectory() {
  return (
    <div className="grid gap-14 xl:grid-cols-2 xl:gap-16">
      <DirectoryGroup title="Por tipo de servicio" description="Si ya tienes un encargo en mente, revisa qué incluye." entries={analysisNeedPaths} targetPrefix="services:need" />
      <DirectoryGroup title="Por tema de gestión" description="Revisa qué datos hay disponibles para tu sector." entries={sectorAnalysisPaths} targetPrefix="services:sector" />
    </div>
  );
}
