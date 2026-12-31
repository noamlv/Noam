import NextLink from "next/link";
import { notFound } from "next/navigation";
import { SecurityCharts } from "@/components/dataperu/security-charts";
import { HomicideChanges } from "@/components/dataperu/homicides";
import { RegionalComparison } from "@/components/dataperu/security-regions";
import { JsonLd } from "@/components/seo/json-ld";
import { Container, Heading } from "@/components/ui";
import { regionalComparison, securityReport } from "@/lib/seguridad";
import { securityPath, securityTopics } from "@/lib/seguridad-topics";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ tema: string }> };
const link = "underline decoration-current/40 underline-offset-4 hover:decoration-current";
export const dynamicParams = false;
export function generateStaticParams() {
  return securityTopics.map((topic) => ({ tema: topic.slug }));
}

async function getTopic({ params }: Props) {
  const { tema } = await params;
  const topic = securityTopics.find((item) => item.slug === tema);
  if (!topic) notFound();
  return { ...topic, path: securityPath + "/" + tema };
}

export async function generateMetadata(props: Props) {
  const { title, description, path } = await getTopic(props);
  return buildMetadata({ title: title + " en el Perú", description, path });
}

export default async function TopicPage(props: Props) {
  const { title, reports, path, slug } = await getTopic(props);
  const sections = reports.map(securityReport);
  const regionalHomicides = slug === "homicidios" ? securityReport("3-7") : null;
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "DataPerú", path: "/dataperu" },
          { name: "Seguridad", path: securityPath },
          { name: title, path }
        ])}
      />
      <header className="bg-[#142c26] text-white">
        <Container className="py-12 md:py-16">
          <NextLink href={securityPath} className={link}>
            Seguridad en el Perú
          </NextLink>
          <Heading as="h1" size="xl" className="mt-7 max-w-[25ch] text-white">
            {title}
          </Heading>
          {sections.length > 1 && (
            <nav
              className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/90"
              aria-label="En esta página"
            >
              {sections.map((item) => (
                <a className={link} key={item.id} href={"#datos-" + item.id}>
                  {item.title}
                </a>
              ))}
            </nav>
          )}
        </Container>
      </header>
      <Container>
        {slug === "regiones" && <RegionalComparison data={regionalComparison()} />}
        {sections.map((report) => (
          <section
            key={report.id}
            id={"datos-" + report.id}
            className="scroll-mt-16 border-b border-border py-12 md:py-16"
          >
            <div className="mb-8 max-w-3xl">
              <Heading className={sections.length === 1 ? "sr-only" : ""}>{report.title}</Heading>
              <p className="mt-3 text-sm leading-6 text-muted">{report.period}</p>
              <p className="mt-4 text-lg leading-8">{report.summary}</p>
            </div>
            <SecurityCharts report={report} />
            <a href={report.source} className={link + " mt-8 inline-block text-sm text-rust"}>
              Fuente: Observatorio Nacional de Seguridad Ciudadana
            </a>
            {regionalHomicides && (
              <div id="territorios" className="scroll-mt-20 mt-10">
                <HomicideChanges
                  chart={regionalHomicides.charts[2]}
                  source={{ name: "SIDPOL · Mininter", url: regionalHomicides.source }}
                />
              </div>
            )}
          </section>
        ))}
        <div className="flex flex-wrap items-center gap-6 py-12">
          <a
            href={path + "/datos.csv"}
            download
            className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white"
          >
            Descargar datos en CSV
          </a>
          <NextLink href={securityPath + "#temas"} className={link}>
            Otros temas de seguridad
          </NextLink>
        </div>
      </Container>
    </>
  );
}
