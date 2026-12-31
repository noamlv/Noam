import { ChartNoAxesCombined, MapPinned, Landmark, Construction } from "lucide-react";
import NextLink from "next/link";
import { Portal } from "@/components/dataperu/portal";
import { JsonLd } from "@/components/seo/json-ld";
import { Container, Heading } from "@/components/ui";
import { municipalities } from "@/lib/dataperu";
import { peruTerritories } from "@/lib/peru-territories";
import { departmentProfiles, departmentSummary } from "@/lib/dataperu-departments";
import { catalogue, sports, tools } from "@/lib/dataperu-directory";
import { securityTopics } from "@/lib/seguridad-topics";
import { medals } from "@/data/processed/ipd-deporte.json";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "DataPerú",
  description:
    "Consulta datos de seguridad, deporte, municipios, inversión pública, agua, saneamiento y educación en el Perú.",
  path: "/dataperu"
});

const link = "underline decoration-current/30 underline-offset-4 hover:decoration-current";
const features = [
  {
    slug: "seguridad",
    title: "Seguridad",
    finding: "Lima Metropolitana registra más denuncias de extorsión. Tumbes encabeza la tasa por habitante.",
    period: "Enero a noviembre de 2026",
    links: securityTopics.map((t) => ["/" + t.slug, t.title])
  },
  {
    slug: "deporte",
    title: "Deporte",
    finding: "Perú ganó 350 medallas más que en 2024. Más de la mitad del aumento fue en oro.",
    period: "Competencias internacionales de 2025",
    links: sports.map(([id, title]) => ["#" + id, title])
  }
];

export default function DataPeru() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "DataPerú", path: "/dataperu" }
        ])}
      />
      <Portal
        count={municipalities.length}
        reference={departmentSummary}
        departments={departmentProfiles
          .map((d) => ({ ...d, name: peruTerritories.find((t) => t.code === d.code)?.name ?? d.name }))
          .sort((a, b) => a.name.localeCompare(b.name, "es"))}
      >
        <section className="py-12 md:py-16">
          <Heading>Explora los datos</Heading>
          <nav className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" aria-label="Explora los datos">
            {tools.map(([href, title, body], i) => {
              const Icon = [ChartNoAxesCombined, MapPinned, Landmark, Construction][i];
              return (
                <NextLink
                  href={href}
                  key={href}
                  prefetch={false}
                  className="group border-t border-border pt-5 hover:border-rust"
                >
                  <Icon size={26} strokeWidth={1.5} className="mb-4 text-rust" aria-hidden />
                  <h3 className="text-xl font-medium leading-tight tracking-tight group-hover:underline">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{body}</p>
                </NextLink>
              );
            })}
          </nav>
        </section>
      </Portal>
      <Container className="py-12 md:py-20">
        <section className="mb-16">
          <Heading>Indicadores y visualizaciones</Heading>
          <div className="mt-7 grid gap-9 border-t border-border pt-7 md:grid-cols-3">
            {catalogue.map(([category, links]) => (
              <section key={category}>
                <h3 className="mb-3 text-xl font-medium tracking-tight">{category}</h3>
                {links.map(([href, title]) => (
                  <NextLink
                    key={href}
                    href={href}
                    prefetch={false}
                    className="block py-2 text-ink/80 underline decoration-ink/20 underline-offset-4 hover:text-rust"
                  >
                    {title}
                  </NextLink>
                ))}
              </section>
            ))}
          </div>
        </section>
        <div className="grid gap-x-14 gap-y-12 md:grid-cols-2">
          {features.map(({ slug, title, finding, period, links }) => (
            <section key={slug}>
              <NextLink href={"/dataperu/" + slug} className="group block" prefetch={false}>
                <h2 className={"text-4xl font-medium tracking-tight md:text-5xl " + link}>{title}</h2>
                <p className="mt-5 text-balance text-xl leading-snug tracking-tight group-hover:text-rust sm:text-2xl">
                  {finding}
                </p>
                <p className="mt-3 text-sm text-muted">{period}</p>
              </NextLink>
              <nav aria-label={title} className="mt-6 grid gap-x-5 sm:grid-cols-2">
                {links.map(([to, text]) => (
                  <NextLink
                    className="border-t border-border py-3 text-[15px] hover:text-rust hover:underline"
                    key={to}
                    href={"/dataperu/" + slug + to}
                    prefetch={false}
                  >
                    {text}
                  </NextLink>
                ))}
              </nav>
              {slug === "deporte" && (
                <NextLink
                  prefetch={false}
                  href="/dataperu/deporte#medallas"
                  className="mt-4 block rounded-xl bg-[#edf4ef] px-5 py-4 hover:bg-[#e3eee8]"
                >
                  <span className="text-sm font-medium">Medallas de oro</span>
                  <div className="mt-4 grid grid-cols-6 gap-2 text-center text-xs tabular-nums">
                    {medals.years.map((year, i) => (
                      <div key={year} className="flex flex-col justify-end gap-1">
                        <span>{medals.gold[i]}</span>
                        <div
                          className="mx-auto w-3/4 max-w-10 bg-[#207268] last-of-type:rounded-t-sm"
                          style={{
                            height: (medals.gold[i] * 78) / Math.max(...medals.gold),
                            backgroundColor: i === medals.years.length - 1 ? "#b04828" : undefined
                          }}
                        />
                        <span>{year}</span>
                      </div>
                    ))}
                  </div>
                </NextLink>
              )}
            </section>
          ))}
        </div>
      </Container>
      <section className="bg-[#14372e] py-14 text-white md:py-20">
        <Container className="grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
          <div>
            <Heading className="max-w-lg text-white">Un diagnóstico para tu distrito o región</Heading>
            <p className="mt-4 max-w-lg leading-7 text-white/85">
              Comparamos los datos de tu territorio con los de otras localidades para identificar dónde faltan
              servicios y qué acciones priorizar.
            </p>
            <NextLink
              className={"mt-5 inline-block text-sm " + link}
              href="/services/estudios-diagnosticos-evaluacion"
            >
              Ver qué incluye un diagnóstico
            </NextLink>
          </div>
          <div className="flex flex-col items-start gap-5 md:items-end">
            <NextLink
              href="/contact?interest=diagnostico-territorial&from=/dataperu"
              data-analytics-event="cta_click"
              data-analytics-target="dataperu:final-contact"
              className="rounded-full bg-white px-6 py-3 font-medium text-ink"
            >
              Consultar por un diagnóstico
            </NextLink>
            <NextLink
              href="/contact?interest=demo-observatorio&from=/dataperu"
              data-analytics-event="cta_click"
              data-analytics-target="dataperu:demo"
              className={"text-sm " + link}
            >
              Consultar por un tablero para mi organización
            </NextLink>
          </div>
        </Container>
      </section>
    </>
  );
}
