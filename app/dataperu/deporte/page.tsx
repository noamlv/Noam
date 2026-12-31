import NextLink from "next/link";
import { Container, Heading, Section } from "@/components/ui";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { quarters, support } from "@/data/processed/ipd-deporte.json";
import { getAnalysisSnapshot } from "@/lib/analysis-library";
import { athleteRelationshipRows } from "@/lib/analysis-report";
import { Beneficiaries, Funding, Participation } from "./explorers";
import { FacilitiesChart, MedalChart } from "./charts";

const path = "/dataperu/deporte";
const title = "Deporte en el Perú";
const catalog = "https://www.gob.pe/38473-instituto-peruano-del-deporte-compendios-y-boletines-estadisticos";
const link = "text-rust underline decoration-rust/40 underline-offset-4 hover:decoration-rust";
const section = "scroll-mt-20 border-t border-border py-12 md:py-20";
const split = "grid gap-9 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20";
const topics = [
  ["medallas", "Medallas"], ["apoyo", "Apoyo al deportista"], ["participantes", "Sexo y edad"],
  ["instalaciones", "Instalaciones"], ["participacion", "Campañas"], ["salud", "Salud deportiva"]
];
const maxParticipants = Math.max(...quarters.flatMap(q => [q.previous, q.participants]));
const fmt = (n: number) => n.toLocaleString("es-PE");

export const metadata = buildMetadata({ title, path,
  description: "Compara el apoyo del IPD por federación y lugar de nacimiento, la participación deportiva por sexo y edad, las medallas y las instalaciones municipales."
});

export default function SportPage() {
  const pad = getAnalysisSnapshot("apoyo-deportista")!;
  return <>
    <JsonLd data={breadcrumbJsonLd([{ name: "Inicio", path: "/" }, { name: "DataPerú", path: "/dataperu" }, { name: title, path }])} />
    <section className="relative isolate overflow-hidden bg-[#142c26] text-white">
      <svg viewBox="-135 0 735 430" className="pointer-events-none absolute -right-40 top-0 -z-10 h-full w-auto opacity-20 md:-right-24 lg:-right-12 lg:max-w-[56%] lg:opacity-100" aria-hidden>
        <g transform="rotate(-28 300 220)" fill="none">
          <path d="M80 285H300a118 118 0 1 0 0-236H80a118 118 0 1 0 0 236Z" stroke="#b24b30" strokeWidth="144" />
          {Array.from({ length: 9 }, (_, i) => 46 + i * 18).map(r =>
            <path key={r} d={`M80 ${167+r}H300a${r} ${r} 0 1 0 0 ${-2*r}H80a${r} ${r} 0 1 0 0 ${2*r}Z`} stroke="#f8d9b8" strokeWidth="1.2" />)}
          <path d="M231 213v144" stroke="white" strokeWidth="5" />
          <circle cx="190" cy="167" r="20" stroke="#83ac92" strokeWidth="1.5" />
          <path d="M190 122v90M80 122v90h220v-90ZM80 144h23v46H80m220 0h-23v-46h23" stroke="#83ac92" strokeWidth="1.5" />
        </g>
      </svg>
      <Container className="py-14 md:py-20">
        <NextLink href="/dataperu" className="underline underline-offset-4">DataPerú</NextLink>
        <Heading as="h1" size="display" className="mt-8 max-w-[10ch] text-white">{title}</Heading>
        <p className="mt-6 max-w-md leading-7 text-white/90">Apoyo a deportistas, resultados internacionales y participación en las actividades del IPD.</p>
      </Container>
    </section>
    <Container><nav aria-label="Temas de deporte" className="flex flex-wrap gap-x-7 gap-y-3 py-6 text-sm font-medium">
      {topics.map(([id, text]) => <a href={"#" + id} className="underline decoration-black/20 underline-offset-4 hover:text-rust" key={id}>{text}</a>)}
    </nav></Container>

    <Section id="medallas" className={section}><Container className={split}>
      <div>
        <Heading>Medallas internacionales</Heading>
        <p className="mt-5 text-lg leading-8">En 2025, los deportistas peruanos ganaron {fmt(2627)} medallas, 350 más que en 2024. Más de la mitad del aumento corresponde al oro: de 649 a 832 medallas.</p>
        <p className="mt-4 text-sm leading-6 text-muted">El IPD incluye competencias con y sin financiamiento del instituto.</p>
      </div>
      <MedalChart />
    </Container></Section>

    <Section id="apoyo" className={section + " bg-panel/40"}><Container>
      <div className="grid items-start gap-9 lg:grid-cols-2 lg:gap-20">
      <div>
        <Heading>Apoyo al deportista</Heading>
        <p className="mt-5 leading-7">En 2025, el Programa de Apoyo al Deportista (PAD) llegó a 437 personas y el de maratonistas a 20. En conjunto, atendieron a 97 deportistas más que en 2024.</p>
        <table className="mt-7 w-full text-right text-sm tabular-nums">
          <caption className="pb-3 text-left text-xl font-medium tracking-tight">Beneficiarios por programa</caption>
          <thead><tr className="text-muted"><th className="text-left">Año</th><th>PAD</th><th>Maratonistas</th><th>Total</th></tr></thead>
          <tbody>{support.years.map((year,i) => <tr className="border-t border-border" key={year}>
            <th scope="row" className="py-3 text-left font-normal">{year}</th>
            <td>{support.pad[i]}</td><td>{support.marathon[i]}</td><td className="font-medium">{support.total[i]}</td>
          </tr>)}</tbody>
        </table>
      </div>
      <Beneficiaries />
      </div>
      <Funding rows={athleteRelationshipRows(pad)} />
      <NextLink href="/analisis/apoyo-deportista#datos" className={`mt-7 inline-block font-medium ${link}`}>Ver el análisis histórico del PAD</NextLink>
    </Container></Section>

    <Section id="participantes" className={section}><Container>
      <Heading>Participación por sexo y edad</Heading>
      <p className="mt-5 max-w-3xl text-lg leading-8">En 2025, el IPD registró {fmt(1335123)} participantes en sus actividades físicas, deportivas y recreativas. En el ámbito escolar, siete de cada diez fueron mujeres.</p>
      <Participation />
    </Container></Section>

    <Section id="instalaciones" className={section + " bg-panel/50"}><Container>
      <Heading>Instalaciones deportivas y recreativas municipales</Heading>
      <p className="mt-5 max-w-3xl text-lg leading-8">En 2025 las municipalidades administraban {fmt(8951)} instalaciones. Lima tenía más en total, pero Arequipa la superaba en losas multideportivas: 556 frente a 546.</p>
      <FacilitiesChart />
    </Container></Section>

    <Section id="participacion" className={section}><Container className={split}>
      <div>
        <Heading>Participación en campañas deportivas del IPD</Heading>
        <p className="mt-5 leading-7">En los dos primeros trimestres de 2026 participaron más personas que en los mismos periodos de 2025. Entre julio y septiembre, la participación cayó un 15.5 %.</p>
        <p className="mt-4 leading-7">Lima Metropolitana concentró el 88.8 % de los participantes del tercer trimestre de 2026.</p>
      </div>
      <div className="space-y-7">
        {quarters.map(q => <figure key={q.period}>
          <figcaption className="mb-2 font-medium">{q.period}</figcaption>
          {[q.previous, q.participants].map((n,i) =>
            <div className="grid grid-cols-[3rem_1fr_5rem] items-center gap-2 py-1 text-sm tabular-nums" key={i}>
              {2025+i}
              <div className={`h-4 rounded-r-sm ${i ? "bg-[#197061]" : "bg-[#a75439]"}`} style={{width: n / maxParticipants * 100 + "%"}} />
              <span className="text-right">{fmt(n)}</span>
            </div>)}
        </figure>)}
      </div>
    </Container></Section>

    <Section id="salud" className={section}><Container className={split}>
      <div>
        <Heading>Salud de los deportistas</Heading>
        <p className="mt-5 leading-7">El IPD brindó {fmt(13506)} atenciones biomédicas en el tercer trimestre de 2026, 692 más que en el primero. Un deportista puede recibir varias atenciones.</p>
      </div>
      <dl className="grid gap-6 sm:grid-cols-3">{quarters.map(q => <div key={q.period} className="border-t-2 border-[#a75439] pt-4">
        <dt>{q.period} de 2026</dt>
        <dd className="my-3 text-4xl font-medium tracking-tight">{fmt(q.visits)}</dd>
        <dd className="text-sm leading-6 text-muted">{fmt(q.health)} atenciones de salud<br/>{fmt(q.evaluations)} evaluaciones</dd>
      </div>)}</dl>
    </Container></Section>
    <Container className="border-t border-border py-12">
      <div className="flex flex-wrap items-center gap-6">
        <a href="/dataperu/deporte/datos.csv" download className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white">Descargar datos en CSV</a>
        <a href={catalog} className={link}>Consultar las estadísticas del IPD en gob.pe</a>
      </div>
    </Container>
  </>;
}
