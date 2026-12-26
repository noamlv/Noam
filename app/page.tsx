import styles from "./home.module.css";
import NextLink from "next/link";
import { RotatingHomeHero } from "@/components/brand/rotating-home-hero";
import { ResourceThumb } from "@/components/content/resource-thumb";
import { TerritoryEntry } from "@/components/dataperu/territory-entry";
import { JsonLd } from "@/components/seo/json-ld";
import { Button, Container, Heading, Section } from "@/components/ui";
import { serviceLines } from "@/lib/brand-content";
import { getFeaturedContent } from "@/lib/content";
import { getInstitutionalCases } from "@/lib/institutional-cases";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Soluciones para decidir mejor",
  description:
    "Estudios, evaluaciones y tableros de seguimiento para gobiernos y empresas. Consulta datos sobre municipios e inversión pública en el Perú.",
  path: "/",
  languages: { es: "/", en: "/en" }
});

const entryPoints = [
  {
    title: "Gobiernos y cooperación",
    description: "Identifica brechas en los servicios y evalúa los resultados de tus programas.",
    href: "/sectors/public-sector"
  },
  {
    title: "Empresas y gremios",
    description: "Compara mercados y riesgos antes de elegir dónde invertir.",
    href: "/sectors/companies"
  },
  {
    title: "Datos abiertos del Perú",
    description: "Perfiles municipales, mapas e indicadores de acceso público.",
    href: "/dataperu"
  }
];

const exploreLinks = [
  { title: "Problemas por departamento", description: "A quiénes afectan y dónde se concentran", href: "/dataperu/agendas-territoriales" },
  { title: "Presupuesto municipal", description: "Cuánto se presupuestó y cuánto se gastó", href: "/dataperu/municipios" },
  { title: "Proyectos de inversión", description: "Montos y avance del gasto por proyecto", href: "/dataperu/inversiones" },
  { title: "Análisis por tema", description: "Residuos, planificación, discapacidad y deporte", href: "/dataperu/analisis" }
];

const publications = [
  { title: "DataPerú", description: "Consulta información de municipios, departamentos, presupuesto y servicios públicos.", href: "/dataperu" },
  { title: "Barómetro ciudadano", description: "Resultados de la encuesta de IMASEN de enero de 2026 y cómo interpretarlos.", href: "/barometro-ciudadano" },
  { title: "Análisis por tema", description: "Revisa nuestros análisis de residuos, planeamiento territorial, discapacidad y deporte.", href: "/dataperu/analisis" }
];

export default async function HomePage() {
  const [insights, indicators, institutionalCases] = await Promise.all([
    getFeaturedContent("insights", 2),
    getFeaturedContent("indicators", 1),
    getInstitutionalCases()
  ]);
  const resources = [...insights, ...indicators]
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
    .slice(0, 3);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Inicio", path: "/" }])} />

      <section className="overflow-hidden pb-16 pt-14 md:pb-24 md:pt-20">
        <Container>
          <div className="grid gap-7 lg:grid-cols-[1fr_0.46fr] lg:items-end lg:gap-12">
            <Heading as="h1" size="display" className="reveal max-w-[15ch]">
              Soluciones para decidir mejor
            </Heading>
            <div className="reveal reveal-delay-2 lg:pb-2">
              <p className="max-w-[32ch] text-balance text-lg leading-relaxed text-ink/80">
                Ayudamos a gobiernos y empresas a decidir dónde invertir y a medir los resultados de sus proyectos.
              </p>
              <Button href="/dataperu/analisis" analyticsEvent="cta_click" analyticsTarget="home:topics" className="mt-6 rounded-full px-6">
                Consulta nuestros análisis
              </Button>
              <NextLink href="/contact?interest=reunion&from=/" prefetch={false} data-analytics-event="cta_click" data-analytics-target="home:meeting" className="mt-2 block w-fit py-2 text-sm font-medium underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                Solicitar una reunión
              </NextLink>
            </div>
          </div>

          <div className="reveal reveal-delay-3 relative mt-12 overflow-hidden rounded-[1.5rem] border border-ink/10 shadow-visual md:mt-16">
            <RotatingHomeHero />
          </div>
          <div className="draw-line mt-8 h-px bg-border" />
          <div className="grid divide-y divide-border border-b border-border sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {exploreLinks.map((link) => (
              <NextLink key={link.href} href={link.href} className="group py-6 sm:px-6 sm:first:pl-0 lg:py-8">
                <h2 className={`${styles.link} text-lg font-medium leading-6 tracking-tight`}>{link.title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted">{link.description}</p>
              </NextLink>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3 text-sm leading-6">
            <p>También diseñamos tableros para seguir el presupuesto y los proyectos de tu organización.</p>
            <NextLink href="/contact?interest=demo-observatorio&from=/" prefetch={false} className={styles.link}>Solicitar una demostración</NextLink>
          </div>
        </Container>
      </section>

      <Section className="border-y border-border bg-[#ded9cc]">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1fr] lg:gap-8">
            <div className="relative overflow-hidden rounded-[1.25rem] bg-[#15211d] p-7 text-white md:p-10">
              <div className="relative flex h-full flex-col">
                <h2 className="max-w-[14ch] text-4xl font-medium leading-[1.02] tracking-[-0.05em] md:text-5xl">Agenda de gestión 2026</h2>
                <p className="mt-6 max-w-xl text-sm leading-7 text-white/62">Revisa qué obras siguen pendientes y qué servicios priorizar en los primeros 100 días.</p>
                <div className="mt-auto flex flex-wrap gap-3 pt-10">
                  <Button href="/electoral/erm-2026" analyticsEvent="cta_click" analyticsTarget="home:erm-2026" variant="secondary" className="rounded-full border-white bg-white text-ink">Consultar la agenda</Button>
                </div>
              </div>
            </div>
            <TerritoryEntry />
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Heading size="xl">Proyectos con instituciones públicas</Heading>
            <Button href="/cases" variant="ghost" className="gap-2">Ver todos los casos</Button>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {institutionalCases.map((item) => (
              <NextLink key={item.slug} href={item.url} className="group flex flex-col overflow-hidden rounded-lg border border-border bg-white transition-colors hover:border-rust">
                <ResourceThumb item={item} className="h-32" />
                <div className="flex flex-1 items-center justify-between gap-3 border-t border-border px-5 py-4">
                  <h3 className={`${styles.link} text-lg font-medium leading-tight tracking-tight`}>{item.title}</h3>

                </div>
              </NextLink>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="border-y border-border bg-[#ded9cc]">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Heading size="xl">Datos y publicaciones</Heading>
            <Button href="/evidence" variant="ghost" className="justify-start gap-2 !text-ink">Ver más publicaciones</Button>
          </div>
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {publications.map((publication) => (
              <article key={publication.href} className="flex flex-col rounded-[1.25rem] border border-border bg-white p-7 md:p-8">
                <h3 className="text-3xl font-medium tracking-tight text-ink"><NextLink className={styles.link} href={publication.href}>{publication.title}</NextLink></h3>
                <p className="mt-3 text-sm leading-7 text-muted">{publication.description}</p>
              </article>
            ))}
          </div>
          <ul className="mt-9 divide-y divide-ink/20 border-y border-ink/20">
            {resources.map((item) => (
              <li key={item.url}>
                <NextLink href={item.url} className={`${styles.link} block py-5 text-lg font-medium leading-snug tracking-tight`}>
                  {item.title}
                </NextLink>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.48fr_1fr] lg:gap-20">
            <div>
              <Heading size="xl">Para quién trabajamos</Heading>
            </div>
            <div className="divide-y divide-border border-y border-border">
              {entryPoints.map((entry) => (
                <NextLink key={entry.href} href={entry.href} className="group block py-5">
                  <span className={`${styles.link} text-xl font-medium tracking-tight md:text-2xl`}>{entry.title}</span>
                  <span className="mt-2 block max-w-2xl text-sm leading-6 text-muted">{entry.description}</span>
                </NextLink>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section id="servicios" className="border-y border-border bg-panel/45">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Heading size="xl">Nuestros servicios</Heading>
            <Button href="/solutions" variant="ghost">Ver opciones de trabajo</Button>
          </div>
          <ul className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
            {serviceLines.map((service) => (
              <li key={service.slug} className="border-t border-rust">
                <NextLink href={`/services/${service.slug}`} className="group block py-5">
                  <h3 className={`${styles.link} text-xl font-medium leading-tight tracking-tight md:text-2xl`}>{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{service.promise}</p>
                </NextLink>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section className="pb-0">
        <Container>
          <div className="relative overflow-hidden rounded-[1.5rem] bg-rust px-6 py-12 text-white md:px-12 md:py-16">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border-[56px] border-white/10" />
            <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
              <div><h2 className="max-w-3xl text-3xl font-medium leading-tight tracking-[-0.045em] md:text-5xl">Cuéntanos qué necesitas estudiar o mejorar</h2></div>
              <div className="flex flex-wrap gap-3"><Button href="/diagnostico" variant="ghost" className="!text-white/90 hover:!text-white">Describir mi consulta</Button><Button href="/contact?interest=reunion&from=/" analyticsEvent="cta_click" analyticsTarget="home:final-contact" variant="secondary" className="rounded-full border-white bg-white px-6 text-ink">Solicitar una reunión</Button></div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
