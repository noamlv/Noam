import NextLink from "next/link";
import { Container, Heading, Section } from "@/components/ui";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { support } from "@/data/processed/ipd-deporte.json";
import { getAnalysisSnapshot } from "@/lib/analysis-library";
import { athleteRelationshipRows } from "@/lib/analysis-report";
import { Beneficiaries, Funding, Participation } from "./explorers";
import { sports as topics } from "@/lib/dataperu-directory";
import { FacilitiesChart, MedalChart, Campaigns, ParticipationComparison } from "./charts";

const path = "/dataperu/deporte";
const title = "Deporte en el Perú";
const catalog = "https://www.gob.pe/38473-instituto-peruano-del-deporte-compendios-y-boletines-estadisticos";
const link = "text-rust underline decoration-rust/40 underline-offset-4 hover:decoration-rust";
const section = "scroll-mt-20 border-t border-border py-12 md:py-20";
const fmt = (n: number) => n.toLocaleString("es-PE");

export const metadata = buildMetadata({
  title,
  path,
  description:
    "Compara el apoyo del IPD por federación y lugar de nacimiento, la participación deportiva por sexo y edad, las medallas y las instalaciones municipales."
});

export default function SportPage() {
  const pad = getAnalysisSnapshot("apoyo-deportista")!;
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "DataPerú", path: "/dataperu" },
          { name: title, path }
        ])}
      />
      <section className="relative isolate overflow-hidden bg-[#142c26] text-white">
        <svg
          viewBox="-135 0 735 430"
          className="pointer-events-none absolute -right-40 top-0 -z-10 h-full w-auto opacity-20 md:-right-24 lg:-right-12 lg:max-w-[56%] lg:opacity-100"
          aria-hidden
        >
          <g transform="rotate(-28 300 220)" fill="none">
            <path
              d="M80 285H300a118 118 0 1 0 0-236H80a118 118 0 1 0 0 236Z"
              stroke="#b24b30"
              strokeWidth="144"
            />
            {Array.from({ length: 9 }, (_, i) => 46 + i * 18).map((r) => (
              <path
                key={r}
                d={`M80 ${167 + r}H300a${r} ${r} 0 1 0 0 ${-2 * r}H80a${r} ${r} 0 1 0 0 ${2 * r}Z`}
                stroke="#f8d9b8"
                strokeWidth="1.2"
              />
            ))}
            <path d="M231 213v144" stroke="white" strokeWidth="5" />
            <circle cx="190" cy="167" r="20" stroke="#83ac92" strokeWidth="1.5" />
            <path
              d="M190 122v90M80 122v90h220v-90ZM80 144h23v46H80m220 0h-23v-46h23"
              stroke="#83ac92"
              strokeWidth="1.5"
            />
          </g>
        </svg>
        <Container className="py-14 md:py-20">
          <NextLink href="/dataperu" className="underline underline-offset-4">
            DataPerú
          </NextLink>
          <Heading as="h1" size="display" className="mt-8 max-w-[10ch] text-white">
            {title}
          </Heading>
          <p className="mt-6 max-w-md leading-7 text-white/90">
            Apoyo a deportistas, resultados internacionales y participación en las actividades del IPD.
          </p>
        </Container>
      </section>
      <Container>
        <nav aria-label="Temas de deporte" className="flex flex-wrap gap-x-7 gap-y-3 py-6 text-sm font-medium">
          {topics.map(([id, text]) => (
            <a
              href={"#" + id}
              className="underline decoration-black/20 underline-offset-4 hover:text-rust"
              key={id}
            >
              {text}
            </a>
          ))}
        </nav>
      </Container>

      <Section id="medallas" className="scroll-mt-20 !py-0">
        <Container>
          <MedalChart />
        </Container>
      </Section>

      <Section id="apoyo" className={section + " bg-panel/40"}>
        <Container>
          <div className="mb-10 grid items-start gap-6 lg:grid-cols-2 lg:gap-20">
            <div>
              <Heading>Apoyo al deportista</Heading>
              <p className="mt-5 leading-7">
                En 2025, el Programa de Apoyo al Deportista (PAD) llegó a 437 personas y el de maratonistas a
                20. En conjunto, atendieron a 97 deportistas más que en 2024.
              </p>
            </div>
            <table className="mt-2 w-full text-right text-sm tabular-nums">
              <caption className="pb-3 text-left text-xl font-medium tracking-tight">
                Beneficiarios por programa
              </caption>
              <thead>
                <tr className="text-muted">
                  <th className="text-left">Año</th>
                  <th>PAD</th>
                  <th>Maratonistas</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {support.years.map((year, i) => (
                  <tr className="border-t border-border" key={year}>
                    <th scope="row" className="py-3 text-left font-normal">
                      {year}
                    </th>
                    <td>{support.pad[i]}</td>
                    <td>{support.marathon[i]}</td>
                    <td className="font-medium">{support.total[i]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Beneficiaries />
          <Funding rows={athleteRelationshipRows(pad)} />
          <NextLink href="/analisis/apoyo-deportista#datos" className={`mt-7 inline-block font-medium ${link}`}>
            Ver el análisis histórico del PAD
          </NextLink>
        </Container>
      </Section>

      <Section id="participantes" className={section}>
        <Container>
          <Heading>Participación por sexo y edad</Heading>
          <p className="mt-5 max-w-3xl text-lg leading-8">
            En 2025, el IPD registró {fmt(1335123)} participantes en sus actividades físicas, deportivas y
            recreativas. En el ámbito escolar, siete de cada diez fueron mujeres.
          </p>
          <Participation />
          <div className="mt-10">
            <ParticipationComparison />
          </div>
        </Container>
      </Section>

      <Section id="instalaciones" className={section + " bg-panel/50"}>
        <Container>
          <Heading>Instalaciones deportivas y recreativas municipales</Heading>
          <p className="mt-5 max-w-3xl text-lg leading-8">
            En 2025 las municipalidades administraban {fmt(8951)} instalaciones. Lima tenía más en total, pero
            Arequipa la superaba en losas multideportivas: 556 frente a 546.
          </p>
          <div className="mt-9">
            <FacilitiesChart />
          </div>
        </Container>
      </Section>

      <Section id="participacion" className="scroll-mt-20 !py-0">
        <Container>
          <Campaigns />
        </Container>
      </Section>
      <Section id="salud" className="scroll-mt-20 !py-0">
        <Container>
          <Campaigns health />
        </Container>
      </Section>
      <Container className="border-t border-border py-12">
        <div className="flex flex-wrap items-center gap-6">
          <a
            href="/dataperu/deporte/datos.csv"
            download
            className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white"
          >
            Descargar datos en CSV
          </a>
          <a href={catalog} className={link}>
            Consultar las estadísticas del IPD en gob.pe
          </a>
        </div>
      </Container>
    </>
  );
}
