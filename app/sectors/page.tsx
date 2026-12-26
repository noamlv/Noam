import { Building2, Landmark } from "lucide-react";
import NextLink from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { Button, Container, Heading, Section } from "@/components/ui";
import { privateIndustries, publicInstitutionTypes, serviceLines } from "@/lib/brand-content";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Sectores",
  description: "Compara servicios públicos, mercados y zonas de inversión en el Perú. Estudios para gobiernos, empresas y organizaciones de cooperación.",
  path: "/sectors"
});

const sectorEntries = [
  {
    icon: Landmark,
    eyebrow: "Gobiernos",
    title: "Dónde priorizar el gasto público",
    description: "Compara la cobertura de servicios entre distritos, revisa las obras pendientes y sustenta tu presupuesto.",
    href: "/sectors/public-sector",
    action: "Explorar sector público",
    color: "bg-[#15211d] text-white"
  },
  {
    icon: Building2,
    eyebrow: "Empresas y organizaciones",
    title: "Dónde invertir o ampliar tu operación",
    description: "Compara la demanda, la competencia y los riesgos de cada zona antes de elegir una ubicación.",
    href: "/sectors/companies",
    action: "Explorar sector privado",
    color: "bg-rust text-white"
  }
];

export default function SectorsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Inicio", path: "/" }, { name: "Sectores", path: "/sectors" }])} />

      <Section className="pb-14 pt-14 md:pb-20 md:pt-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_0.48fr] lg:items-end lg:gap-20">
            <div>

              <Heading as="h1" size="display" className="reveal reveal-delay-1 max-w-[14ch]">Servicios para gobiernos y empresas</Heading>
            </div>
            <div className="reveal reveal-delay-2">
              <p className="text-base leading-8 text-ink/68">Un municipio puede usar un mapa para decidir dónde ampliar la red de agua. Una empresa, para elegir dónde abrir una sede.</p>
              <Button href="/diagnostico?from=/sectors" analyticsEvent="cta_click" analyticsTarget="sectors:scope" variant="ghost" className="mt-7 gap-2">Describir mi proyecto</Button>
            </div>
          </div>
        </Container>
      </Section>

      <section>
        <Container>
          <div className="grid gap-5 lg:grid-cols-2">
            {sectorEntries.map((entry) => {
              const Icon = entry.icon;
              return (
                <NextLink key={entry.href} href={entry.href} className={`group relative min-h-[360px] overflow-hidden rounded-[1.5rem] p-7 shadow-visual md:p-10 ${entry.color}`}>
                  <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border-[52px] border-white/10 transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute bottom-[-8rem] left-[-5rem] h-72 w-72 rounded-full border border-white/10" />
                  <div className="relative flex h-full flex-col">
                    <div className="flex items-center justify-between">
                      <Icon className="h-6 w-6 text-white/60" aria-hidden />
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">{entry.eyebrow}</span>
                    </div>
                    <div className="mt-auto pt-16">
                      <h2 className="max-w-xl text-3xl font-medium leading-[1.05] tracking-[-0.045em] md:text-5xl">{entry.title}</h2>
                      <p className="mt-5 max-w-lg text-sm leading-7 text-white/68">{entry.description}</p>
                      <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium">{entry.action}</span>
                    </div>
                  </div>
                </NextLink>
              );
            })}
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.42fr_1fr] lg:gap-20">
            <div>

              <Heading size="xl">Gestión pública por nivel de gobierno</Heading>
              <Button href="/sectors/public-sector" variant="ghost" className="mt-7 gap-2">Ver servicios para gobiernos</Button>
            </div>
            <div className="divide-y divide-border border-y border-border">
              {publicInstitutionTypes.map((institution, index) => (
                <NextLink key={institution.slug} href={`/sectors/public-sector/${institution.slug}`} className="group grid gap-4 py-6 md:grid-cols-[40px_0.58fr_1fr]">
                  <span className="font-mono text-[10px] text-rust">0{index + 1}</span>
                  <h2 className="text-lg font-medium leading-snug text-ink">{institution.label}</h2>
                  <div><p className="text-sm leading-6 text-ink/65">{institution.description}</p><p className="mt-3 text-xs font-medium text-rust">{institution.entry}</p></div>
                </NextLink>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-y border-border bg-panel/45">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.42fr_1fr] lg:gap-20">
            <div>

              <Heading size="xl">Empresas y cooperación</Heading>
              <Button href="/sectors/companies" variant="ghost" className="mt-7 gap-2">Ver servicios para empresas</Button>
            </div>
            <div className="grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2">
              {privateIndustries.map((industry, index) => (
                <NextLink key={industry.slug} href={`/sectors/companies/${industry.slug}`} className="group min-h-[220px] bg-canvas p-6 transition-colors hover:bg-panel">
                  <span className="font-mono text-[10px] text-rust">0{index + 1}</span>
                  <h2 className="mt-7 text-xl font-medium tracking-[-0.03em] text-ink">{industry.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-ink/62">{industry.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-rust">Ver servicios del sector</span>
                </NextLink>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.42fr_1fr] lg:gap-20">
            <div><Heading size="xl">Nuestros servicios</Heading></div>
            <div className="divide-y divide-border border-y border-border">
              {serviceLines.map((service) => (
                <NextLink key={service.slug} href={`/services/${service.slug}`} className="group grid gap-4 py-6 sm:grid-cols-[44px_0.7fr_1fr] sm:items-center">
                  <span className="font-mono text-[10px] text-rust">{service.number}</span>
                  <h2 className="text-lg font-medium leading-snug text-ink">{service.title}</h2>
                  <p className="text-sm leading-6 text-ink/62">{service.promise}</p>
                </NextLink>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="pb-0">
        <Container>
          <div className="rounded-[1.5rem] bg-[#15211d] px-6 py-12 text-white md:px-12 md:py-16">
            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
              <div><h2 className="mt-4 max-w-3xl text-3xl font-medium leading-tight tracking-[-0.045em] md:text-5xl">Cuéntanos qué necesitas y para cuándo</h2></div>
              <Button href="/contact?interest=reunion&from=/sectors" variant="secondary" className="rounded-full border-white bg-white px-6 text-ink">Solicitar una reunión</Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
