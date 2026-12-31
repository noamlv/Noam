import { Check, Database, Droplets, FileChartColumn, GraduationCap, Layers3, MapPinned, Radar, Search, ShieldAlert } from "lucide-react";
import NextLink from "next/link";
import { TerritoryMap } from "@/components/brand/territory-map";
import { JsonLd } from "@/components/seo/json-ld";
import { Button, Container, Heading, Section } from "@/components/ui";
import { dataperuSummary, formatMetric, formatPercent, projectSummary, renamuSummary } from "@/lib/dataperu";
import { educationSummary } from "@/lib/dataperu-education";
import { waterSanitationSummary } from "@/lib/dataperu-water-sanitation";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "DataPerú",
  description: "Consulta datos de seguridad, deporte, municipios, inversión pública, agua, saneamiento y educación en el Perú.",
  path: "/dataperu"
});

const decisionPaths = [
  {
    icon: FileChartColumn,
    title: "Análisis por tema",
    description: "Compara cifras de seguridad, deporte, residuos, planificación territorial y discapacidad.",
    href: "/dataperu/analisis",
    action: "Elegir un tema"
  },
  {
    icon: MapPinned,
    title: "Problemas por departamento",
    description: "Identifica a quién afecta cada problema y qué alternativas quedan por evaluar.",
    href: "/dataperu/agendas-territoriales",
    action: "Ver agendas territoriales"
  },
  {
    icon: Search,
    title: "Perfiles municipales",
    description: "Revisa cuántas personas viven en el distrito y con qué recursos cuenta su municipalidad.",
    href: "/dataperu/municipios",
    action: "Buscar un municipio"
  },
  {
    icon: FileChartColumn,
    title: "Proyectos de inversión",
    description: `Compara hasta ${projectSummary.maxProjectsPerMunicipality} proyectos por municipio, los de mayor presupuesto.`,
    href: "/dataperu/inversiones",
    action: "Ver inversiones municipales"
  }
];

const modules = [
  { icon: ShieldAlert, title: "Seguridad en el Perú", description: "Compara denuncias, victimización, personal policial y gasto en seguridad por región.", href: "/dataperu/seguridad" },
  { icon: FileChartColumn, title: "Deporte en el Perú", description: "Compara instalaciones municipales, participación en campañas del IPD y resultados internacionales.", href: "/dataperu/deporte" },
  { icon: Droplets, title: "Agua y saneamiento", description: `Cobertura por red pública en ${formatMetric(waterSanitationSummary.districts)} distritos según los Censos Nacionales 2025.`, href: "/dataperu/agua-saneamiento" },
  { icon: GraduationCap, title: "Educación", description: `Matrícula en educación básica regular (EBR) por nivel, ámbito y tipo de gestión en ${formatMetric(educationSummary.districts)} distritos según el Minedu.`, href: "/dataperu/educacion" },
  { icon: MapPinned, title: "Mapa de gestión e inversión", description: "Compara cinco indicadores en un mapa con límites departamentales referenciales.", href: "/dataperu/mapa" },
  { icon: MapPinned, title: "Atlas departamental", description: "Presupuesto, inversión y capacidades municipales agregadas en 25 departamentos.", href: "/dataperu/departamentos" },
  { icon: Radar, title: "Radar municipal", description: "Compara recursos, ejecución del presupuesto y capacidades declaradas entre municipios similares.", href: "/dataperu/radar" },
  { icon: Layers3, title: "Temas de gestión", description: "Residuos, seguridad, riesgos, economía local y ambiente.", href: "/dataperu/temas" },
  { icon: Database, title: "Datos y metodología", description: "Conoce la fuente y el cálculo de los indicadores de capacidad municipal.", href: "/indicators/ficha-capacidad-municipal" }
];

const applications = [
  "Compara el gasto de municipios con recursos similares.",
  "Identifica distritos con menor acceso a la red de agua.",
  "Revisa cómo se distribuye la matrícula entre escuelas públicas y privadas."
];

const coverageRoadmap = [
  { title: "Gestión e inversión", state: "Disponible", description: "Presupuesto, ejecución financiera, proyectos y capacidades municipales." },
  { title: "Servicios y bienestar", state: "Dos temas disponibles", description: "Agua y saneamiento con Censos 2025, y matrícula en educación básica regular por distrito con información oficial del Minedu 2025. Las fuentes de salud siguen en evaluación." },
  { title: "Seguridad y riesgos", state: "Evaluación de fuentes", description: "Victimización, capacidades preventivas, emergencias y exposición territorial." },
  { title: "Empleo y economía local", state: "Evaluación de fuentes", description: "Estructura productiva, actividad empresarial, empleo y condiciones para invertir." }
];

function MunicipalBudget() {
  const rows = [
    { label: "Presupuesto total", percent: dataperuSummary.totalExecutionPercent, color: "bg-[#bfce9a]" },
    { label: "Presupuesto de inversión", percent: dataperuSummary.totalInvestmentExecutionPercent, color: "bg-[#e7a88b]" }
  ];

  return (
    <figure className="rounded-[1.25rem] border border-white/15 bg-[#1b2d27] p-6 sm:p-9">
      <figcaption className="text-2xl font-medium leading-tight tracking-tight md:text-3xl">
        Ejecución del presupuesto municipal en 2025
      </figcaption>
      {rows.map(({ label, percent, color }) => (
        <div key={label} className="mt-8">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-sm text-white/85">{label}</span>
            <strong className="text-3xl font-medium tracking-tight tabular-nums sm:text-4xl">{formatPercent(percent)}</strong>
          </div>
          <div aria-hidden className="mt-3 h-3 overflow-hidden rounded-full bg-white/10">
            <div className={`h-full rounded-full ${color}`} style={{ width: `${percent}%` }} />
          </div>
        </div>
      ))}
      <p className="mt-8 border-t border-white/15 pt-5 text-sm leading-6 text-white/75">
        De cada S/ 100 destinados a inversión, los municipios ejecutaron en conjunto S/ {formatMetric(Math.round(dataperuSummary.totalInvestmentExecutionPercent))}.
      </p>
      <NextLink href="/dataperu/panorama-municipal-2025" className="mt-4 inline-block text-sm underline decoration-white/40 underline-offset-4">Ver el análisis municipal</NextLink>
    </figure>
  );
}

export default function DataPeruPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Inicio", path: "/" }, { name: "DataPerú", path: "/dataperu" }])} />
      <section className="overflow-hidden bg-[#15211d] pb-20 pt-14 text-white md:pb-28 md:pt-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1fr] lg:items-center lg:gap-20">
            <div>
              <Heading as="h1" size="display" className="max-w-[12ch] text-white">DataPerú</Heading>
              <p className="mt-5 text-2xl font-medium leading-tight tracking-[-0.035em] text-white/92 md:text-3xl">¿Cómo se gasta el presupuesto de tu municipio?</p>
              <p className="mt-6 max-w-xl text-sm leading-7 text-white/62 md:text-base">
                Compara la inversión municipal con las necesidades de cada distrito. Consulta proyectos, acceso al agua y matrícula escolar en los 25 departamentos.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/dataperu/municipios" variant="secondary" className="rounded-full border-white bg-white text-ink">Buscar mi municipio</Button>
                <Button href="/dataperu/analisis" variant="ghost" className="text-white/70 hover:text-white">Consulta nuestros análisis</Button>
              </div>
            </div>
            <MunicipalBudget />
          </div>
        </Container>
      </section>

      <section className="border-b border-border bg-panel/55 py-8">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: formatMetric(renamuSummary.municipalities), label: "municipalidades con ficha" },
              { value: formatMetric(projectSummary.projects), label: "proyectos de inversión incluidos" },
              { value: `S/ ${formatMetric(Math.round(dataperuSummary.totalPim / 1_000_000))} millones`, label: "de presupuesto municipal modificado en 2025" },
              { value: `S/ ${formatMetric(Math.round(dataperuSummary.totalAccrued / 1_000_000))} millones`, label: "de gasto municipal devengado en 2025" }
            ].map((metric) => (
              <div key={metric.label} className="border-l border-border pl-5">
                <p className="text-2xl font-medium tracking-[-0.035em] text-ink">{metric.value}</p>
                <p className="mt-1 text-xs leading-5 text-muted">{metric.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-[11px] leading-5 text-muted">Fuentes: MEF, INEI y Registro Nacional de Municipalidades (RENAMU). La ejecución se calcula dividiendo el gasto devengado entre el presupuesto institucional modificado (PIM) de todos los municipios.</p>
        </Container>
      </section>

      <Section id="explorar">
        <Container>
          <Heading size="xl">Explora los datos</Heading>
          <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {decisionPaths.map((path) => {
              const Icon = path.icon;
              return (
                <NextLink key={path.title} href={path.href} className="group flex min-h-[300px] flex-col bg-panel p-6 transition-colors hover:bg-canvas md:p-7">
                  <Icon className="h-5 w-5 text-rust" aria-hidden />
                  <h2 className="mt-12 text-xl font-medium leading-tight tracking-[-0.03em] text-ink">{path.title}</h2>
                  <p className="mt-4 text-sm leading-6 text-ink/62">{path.description}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-8 text-xs font-medium text-rust">{path.action}</span>
                </NextLink>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section className="border-y border-border bg-panel/45">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.48fr_1fr] lg:gap-20">
            <div>

              <Heading size="xl">Mapas, indicadores y fuentes</Heading>
              <p className="mt-5 text-sm leading-7 text-ink/65">Consulta el año y la fuente de cada indicador antes de comparar dos lugares.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {modules.map((module) => {
                const Icon = module.icon;
                return (
                  <NextLink key={module.title} href={module.href} className="group rounded-md border border-border bg-panel p-6 transition-all duration-220 hover:-translate-y-0.5 hover:border-border-strong">
                    <Icon className="h-5 w-5 text-rust" aria-hidden />
                    <h2 className="mt-5 text-xl font-medium tracking-[-0.025em] text-ink group-hover:text-rust">{module.title}</h2>
                    <p className="mt-3 text-sm leading-6 text-ink/65">{module.description}</p>
                  </NextLink>
                );
              })}
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-8">
            <div>
              <h2 className="text-2xl font-medium tracking-tight">Un tablero para tu organización</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">Podemos combinar estos indicadores con tus registros para seguir las metas de cada sede o proyecto.</p>
            </div>
            <Button href="/contact?interest=demo-observatorio&from=/dataperu" analyticsEvent="cta_click" analyticsTarget="dataperu:demo">Solicitar una demostración</Button>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_0.72fr] lg:items-center lg:gap-20">
            <TerritoryMap className="min-h-[430px]" />
            <div>

              <Heading size="xl">Las diferencias entre distritos</Heading>
              <p className="mt-5 text-sm leading-7 text-ink/65">El promedio nacional puede ocultar diferencias entre distritos vecinos.</p>
              <div className="mt-7 grid gap-3">
                {applications.map((application) => <p key={application} className="flex items-center gap-3 text-sm text-ink/72"><Check className="h-4 w-4 text-rust" />{application}</p>)}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-y border-border bg-[#15211d] text-white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.42fr_1fr] lg:gap-20">
            <div>
              <ShieldAlert className="h-5 w-5 text-[#d9a48f]" aria-hidden />
              <Heading size="xl" className="mt-6 text-white">Datos disponibles y en revisión</Heading>
              <p className="mt-5 text-sm leading-7 text-white/58">Aún revisamos las fuentes sobre seguridad y empleo. Si necesitas un análisis de tu zona, podemos evaluar qué datos permiten hacerlo.</p>
              <Button href="/insights/dataperu-infraestructura-decision-territorial" variant="ghost" className="mt-7 gap-2 !text-white/70 hover:!text-white">Leer cómo se construye DataPerú</Button>
            </div>
            <div className="divide-y divide-white/14 border-y border-white/14">
              {coverageRoadmap.map((item, index) => (
                <article key={item.title} className="grid gap-4 py-6 sm:grid-cols-[38px_1fr_auto] sm:items-start">
                  <span className="font-mono text-[10px] text-[#d9a48f]">{String(index + 1).padStart(2, "0")}</span>
                  <div><h2 className="text-lg font-medium tracking-[-0.02em] text-white">{item.title}</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-white/55">{item.description}</p></div>
                  <span className="w-fit rounded-full border border-white/15 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-white/58">{item.state}</span>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="pb-0">
        <Container>
          <div className="relative overflow-hidden rounded-[1.5rem] bg-rust px-7 py-12 text-white md:px-12 md:py-16">
            <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border-[54px] border-white/10" />
            <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <h2 className="max-w-3xl text-3xl font-medium leading-tight tracking-[-0.045em] md:text-5xl">Un diagnóstico para tu distrito o región</h2>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-white/90">Identifica qué zonas necesitan atención y qué inversiones podrían cubrir esas necesidades.</p>
                <NextLink href="/services/estudios-diagnosticos-evaluacion" className="mt-6 inline-block text-sm underline underline-offset-4">Ver qué incluye un diagnóstico</NextLink>
              </div>
              <Button href="/contact?interest=diagnostico-territorial&from=/dataperu" analyticsEvent="cta_click" analyticsTarget="dataperu:final-contact" variant="secondary" className="rounded-full border-white bg-white px-6 text-ink">Consultar por un diagnóstico</Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
