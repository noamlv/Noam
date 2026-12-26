import { BarChart3, Building2, FileSearch, Map, Newspaper, Route, UsersRound } from "lucide-react";
import NextLink from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge, Button, Container, Eyebrow, Heading, Section } from "@/components/ui";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Electoral",
  description: "Compara los planes de gobierno con las necesidades de tu municipio o región y organiza las prioridades de los primeros 100 días.",
  path: "/electoral"
});

const audiences = [
  {
    icon: Route,
    label: "Gobiernos regionales y municipales",
    question: "¿Qué atender en los primeros 100 días?",
    answer: "Revisamos las obras pendientes, los recursos disponibles y los compromisos de gestión. Recibes una agenda con plazos y responsables.",
    href: "/contact?interest=transicion&from=/electoral",
    action: "Consultar por un plan de 100 días"
  },
  {
    icon: Building2,
    label: "Empresas y organizaciones",
    question: "¿Qué proyectos pueden afectar tu operación?",
    answer: "Preparamos un informe sobre las inversiones y propuestas de las nuevas autoridades en las zonas donde trabajas.",
    href: "/contact?interest=informe-territorial&from=/electoral",
    action: "Solicitar un informe territorial"
  },
  {
    icon: UsersRound,
    label: "Ciudadanía",
    question: "¿Qué propusieron los partidos?",
    answer: "Compara los planes de gobierno por tema y consulta los documentos originales.",
    href: "/electoral/planometro-2026",
    action: "Comparar propuestas"
  },
  {
    icon: Newspaper,
    label: "Prensa e investigación",
    question: "¿Qué muestran las encuestas?",
    answer: "Revisa los resultados de enero de 2026 por grupo de población y consulta cómo se hizo la encuesta.",
    href: "/electoral/barometro-enero-2026",
    action: "Consultar el Barómetro"
  }
];

const cycle = [
  { number: "01", title: "Propuestas", text: "Identifica qué prometió cada organización y a quién beneficiaría." },
  { number: "02", title: "Presupuesto", text: "Contrasta cada propuesta con los recursos y proyectos de la zona." },
  { number: "03", title: "Transferencia", text: "Revisa qué obras y servicios requieren atención inmediata." },
  { number: "04", title: "Gestión", text: "Asigna responsables y fechas para comprobar el avance de cada compromiso." }
];

const products = [
  { icon: BarChart3, title: "Conteo presidencial 2026", status: "Acceso libre", description: "Compara los votos registrados en el Perú y en el extranjero al 15 de abril de 2026.", href: "/analisis/conteo-presidencial-2026", metrics: ["84,720 mesas", "Conteo parcial"] },
  { icon: FileSearch, title: "Planómetro", status: "Acceso libre", description: "Distingue las propuestas que fijan una meta de las que solo expresan una intención.", href: "/electoral/planometro-2026", metrics: ["36 planes", "2,742 propuestas operativas"] },
  { icon: BarChart3, title: "Barómetro electoral", status: "Acceso libre", description: "Compara las respuestas de distintos grupos en la encuesta de enero de 2026.", href: "/electoral/barometro-enero-2026", metrics: ["1,300 entrevistas", "184 variables"] },
  { icon: Map, title: "Perfiles territoriales", status: "Acceso libre", description: "Revisa la población, el presupuesto y las inversiones de cada municipio.", href: "/dataperu/municipios", metrics: ["1,891 municipalidades", "9,429 proyectos"] },
  { icon: Route, title: "Gobierno desde el día uno", status: "Servicio", description: "Prepara la transferencia de gestión y organiza el trabajo de los primeros 100 días.", href: "/solutions/transferencia-gestion-100-dias", metrics: ["Agenda priorizada", "Sistema de seguimiento"] }
];


export default function ElectoralPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Inicio", path: "/" }, { name: "Electoral", path: "/electoral" }])} />
      <Section className="pb-16 pt-14 md:pb-24 md:pt-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_0.42fr] lg:items-end">
            <div>
              <Heading as="h1" size="display" className="max-w-[15ch]">Análisis electoral y planes de gobierno</Heading>
            </div>
            <div>
              <p className="text-sm leading-7 text-ink/68 md:text-base">Contrasta las propuestas con el presupuesto y los proyectos de tu municipio o región. Consulta los planes y las encuestas de 2026 con sus fuentes y fechas.</p>
              <div className="mt-7 flex flex-wrap gap-3"><Button href="/electoral/erm-2026" className="rounded-full">Ver la agenda regional y municipal</Button><Button href="/electoral/planometro-2026" variant="ghost">Explorar Planómetro</Button></div>
            </div>
          </div>
        </Container>
      </Section>

      <section className="border-y border-border bg-[#ded9cc]">
        <Container>
          <NextLink href="/electoral/erm-2026" className="group grid gap-8 py-8 sm:grid-cols-[auto_1fr_auto] sm:items-center md:py-10">
            <div className="flex h-20 w-20 flex-col justify-center rounded-full border border-ink/20 text-center">
              <span className="text-xl font-medium tracking-[-0.04em] text-ink">100</span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-rust">Días</span>
            </div>
            <div>
              <Eyebrow>Especial ERM 2026</Eyebrow>
              <h2 className="mt-2 text-2xl font-medium tracking-[-0.035em] text-ink md:text-3xl">Prioridades de la nueva gestión</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-ink/62">Identifica qué servicios deben continuar, qué obras revisar y qué compromisos pueden cumplirse en los primeros meses.</p>
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-medium text-ink">Consultar la agenda</span>
          </NextLink>
        </Container>
      </section>

      <Section>
        <Container>
          <Heading size="xl">Servicios y consultas abiertas</Heading>
          <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-2">
            {audiences.map((audience) => {
              const Icon = audience.icon;
              return (
                <article key={audience.label} className="bg-panel p-6 md:p-8">
                  <div className="flex items-center justify-between gap-4"><Icon className="h-5 w-5 text-rust" aria-hidden /><span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-muted">{audience.label}</span></div>
                  <h2 className="mt-10 max-w-lg text-2xl font-medium leading-tight tracking-[-0.035em] text-ink">{audience.question}</h2>
                  <p className="mt-4 max-w-xl text-sm leading-6 text-ink/62">{audience.answer}</p>
                  <NextLink href={audience.href} prefetch={false} className="mt-5 inline-block text-sm font-medium text-rust underline underline-offset-4">{audience.action}</NextLink>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      <section className="bg-[#15211d] py-12 text-white md:py-16">
        <Container>
          <div className="grid gap-px overflow-hidden rounded-md bg-white/15 md:grid-cols-4">
            {cycle.map((stage) => (
              <article key={stage.number} className="bg-[#15211d] p-6 md:min-h-[270px]">
                <span className="text-xs font-semibold text-[#d9a48f]">{stage.number}</span>
                <h2 className="mt-14 text-xl font-medium tracking-[-0.025em] text-white">{stage.title}</h2>
                <p className="mt-3 text-sm leading-6 text-white/55">{stage.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid gap-8 md:grid-cols-[0.55fr_1fr] md:items-end">
            <div><Heading size="xl">Análisis y herramientas</Heading></div>
            <p className="text-sm leading-7 text-ink/65">Los análisis electorales son de consulta libre. Si tu equipo necesita preparar la transferencia, puedes solicitar un plan de trabajo.</p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {products.map((product) => {
              const Icon = product.icon;
              return (
                <NextLink key={product.title} href={product.href} className="group rounded-md border border-border bg-panel p-6 transition-all hover:-translate-y-0.5 hover:border-border-strong">
                  <div className="flex items-start justify-between"><Icon className="h-5 w-5 text-rust" /><div className="flex gap-2"><Badge>{product.status}</Badge></div></div>
                  <h2 className="mt-10 text-2xl font-medium tracking-[-0.03em] text-ink">{product.title}</h2>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-ink/65">{product.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">{product.metrics.map((metric) => <span key={metric} className="rounded-full border border-border bg-canvas px-3 py-1.5 text-[10px] font-medium text-ink/65">{metric}</span>)}</div>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink">Explorar</span>
                </NextLink>
              );
            })}
          </div>
        </Container>
      </Section>



      <Section className="pb-0">
        <Container>
          <div className="rounded-[1.5rem] bg-rust px-7 py-12 text-white md:px-12 md:py-16">
            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
              <div><h2 className="mt-4 max-w-3xl text-3xl font-medium leading-tight tracking-[-0.045em] md:text-5xl">¿Necesitas un análisis de tu región o municipio?</h2></div>
              <Button href="/contact?interest=electoral&from=/electoral" analyticsEvent="cta_click" analyticsTarget="electoral:final-contact" variant="secondary" className="rounded-full border-white bg-white px-6 text-ink">Solicitar un análisis</Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
