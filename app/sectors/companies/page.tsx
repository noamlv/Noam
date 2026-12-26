import { Check } from "lucide-react";
import Image from "next/image";
import NextLink from "next/link";
import { SolutionCard } from "@/components/content/solution-card";
import { JsonLd } from "@/components/seo/json-ld";
import { Button, Container, Eyebrow, Heading, Section } from "@/components/ui";
import { privateIndustries, serviceLines } from "@/lib/brand-content";
import { getSolutionsForMarket } from "@/lib/solutions";
import { breadcrumbJsonLd, buildMetadata, serviceJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

const companiesDescription = "Estudios de mercado, inteligencia territorial, evaluación, observatorios e IA para empresas que invierten, operan o crecen en el Perú.";

export const metadata = buildMetadata({
  title: "Consultoría de datos e inteligencia territorial para empresas",
  description: companiesDescription,
  path: "/sectors/companies"
});

export default function CompaniesPage() {
  const privateSolutions = getSolutionsForMarket("private");

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Inicio", path: "/" }, { name: "Sectores", path: "/sectors" }, { name: "Empresas", path: "/sectors/companies" }])} />
      <JsonLd data={serviceJsonLd({ name: "Consultoría de datos e inteligencia territorial para empresas", description: companiesDescription, url: `${siteConfig.url}/sectors/companies` })} />
      <Section className="pb-16 pt-14 md:pb-24 md:pt-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_0.82fr] lg:items-center lg:gap-16">
            <div>
              <Eyebrow className="text-rust">Consultoría para empresas y gremios</Eyebrow>
              <Heading as="h1" size="display" className="max-w-[14ch]">Dónde invertir y cómo evaluar los riesgos</Heading>
              <p className="mt-7 max-w-2xl text-base leading-8 text-ink/68">
                Comparamos la demanda, la competencia y el acceso a servicios en las zonas que te interesan. Recibes un informe con las ventajas y los riesgos de cada ubicación.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/contact?interest=reunion&from=/sectors/companies" className="rounded-full">Solicitar una reunión</Button>
                <Button href="/estudios-mercado-inteligencia-territorial" variant="ghost">Ver estudios de mercado</Button>
              </div>
            </div>
            <div className="relative min-h-[380px] overflow-hidden rounded-[1.25rem] border border-border shadow-visual">
              <Image src="/images/noam-private-sector.jpg" alt="Equipo técnico observando infraestructura y actividad productiva en un valle peruano" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 46vw" priority />
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-y border-border bg-panel/45">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.42fr_1fr] lg:gap-20">
            <div>

              <Heading size="xl">Estudios para tu próxima inversión</Heading>
              <Button href="/solutions" variant="ghost" className="mt-6 gap-2">Ver todas las soluciones</Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {privateSolutions.map((solution) => <SolutionCard key={solution.slug} solution={solution} />)}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-b border-border bg-[#e8ebe3]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.46fr_1fr] lg:items-end lg:gap-20">
            <div><Heading size="xl">Qué compra el Estado y a quién</Heading></div>
            <div><p className="max-w-2xl text-sm leading-7 text-ink/68">Identifica qué entidades compran productos como los tuyos, en qué meses y qué proveedores participan. Así puedes decidir qué oportunidades revisar en los canales oficiales.</p><Button href="/analisis-contrataciones-publicas-proveedores" analyticsEvent="cta_click" analyticsTarget="companies:public-procurement" variant="ghost" className="mt-6 gap-2">Explorar contrataciones y proveedores</Button></div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.55fr_1fr] lg:gap-20">
            <div>

              <Heading size="xl">Servicios por sector empresarial</Heading>
            </div>
            <div className="grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2">
              {privateIndustries.map((industry, index) => (
                <NextLink key={industry.slug} href={`/sectors/companies/${industry.slug}`} className="group flex min-h-[280px] flex-col bg-canvas p-6 transition-colors hover:bg-panel">
                  <span className="font-mono text-[10px] text-rust">0{index + 1}</span>
                  <h2 className="mt-7 text-xl font-medium tracking-[-0.03em] text-ink">{industry.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-ink/62">{industry.description}</p>
                  <ul className="mt-auto space-y-2 border-t border-border pt-5">
                    {industry.decisions.map((decision) => <li key={decision} className="flex items-center gap-2 text-xs text-ink/68"><Check className="h-3.5 w-3.5 text-rust" />{decision}</li>)}
                  </ul>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-rust">Explorar práctica</span>
                </NextLink>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-y border-border bg-panel/45">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.42fr_1fr] lg:gap-20">
            <div><Heading size="xl">¿Qué necesitas investigar sobre tu negocio?</Heading><p className="mt-5 text-sm leading-7 text-ink/65">Usamos datos públicos y entrevistas con clientes y actores locales para contrastar tus opciones.</p></div>
            <div className="divide-y divide-border border-y border-border">
              {["¿En qué territorio conviene invertir o expandirse?", "¿Qué actores, riesgos y cambios debemos monitorear?", "¿Cómo medir percepción, experiencia o impacto?", "¿Qué información necesita el directorio para decidir?", "¿Qué proceso puede mejorar con automatización o IA?"].map((question, index) => (
                <div key={question} className="grid grid-cols-[38px_1fr] gap-4 py-6"><span className="font-mono text-[10px] text-rust">0{index + 1}</span><p className="text-lg font-medium leading-snug tracking-[-0.02em] text-ink">{question}</p></div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-[#15211d] text-white">
        <Container>
          <Eyebrow className="text-white/55">Capacidades</Eyebrow>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {serviceLines.map((service) => (
              <NextLink key={service.slug} href={`/services/${service.slug}`} className="group border-t border-white/20 pt-5">
                <h2 className="text-xl font-medium tracking-[-0.03em] text-white">{service.title}</h2>
                <p className="mt-3 text-sm leading-6 text-white/55">{service.promise}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-xs text-white/70">Ver servicio</span>
              </NextLink>
            ))}
          </div>
          <div className="mt-16 flex flex-col justify-between gap-6 border-t border-white/20 pt-8 md:flex-row md:items-center">
            <p className="max-w-2xl text-2xl font-medium leading-tight tracking-[-0.035em] text-white md:text-3xl">Cuéntanos qué ubicaciones estás evaluando.</p>
            <div className="flex flex-wrap gap-4">
              <Button href="/contact?interest=informe-territorial&from=/sectors/companies" className="rounded-full">Solicitar un informe territorial</Button>
              <Button href="/diagnostico" variant="ghost" className="text-white/75 hover:text-white">Describir mi consulta</Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
