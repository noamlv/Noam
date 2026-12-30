import { BarChart3, Building2, Check, Landmark } from "lucide-react";
import Image from "next/image";
import NextLink from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { Button, Container, Eyebrow, Heading, Section } from "@/components/ui";
import analyses from "@/content/analysis-copy.json";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { teamCourses } from "@/lib/courses";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "Solutions for better decisions",
  description: "NOAM develops research, decision systems and responsible AI for governments, companies and organizations operating across Peru.",
  path: "/en",
  locale: "en_US",
  languages: { es: siteConfig.url, en: `${siteConfig.url}/en` }
});

const capabilities = [
  {
    number: "01",
    title: "Research, diagnostics and evaluation",
    text: "Understand problems, measure results and establish priorities through territorial, institutional, quantitative and qualitative evidence.",
    href: "/services/estudios-diagnosticos-evaluacion"
  },
  {
    number: "02",
    title: "Observatories and decision systems",
    text: "Connect indicators, projects, budgets and services with alerts, ownership and management routines.",
    href: "/services/observatorios-sistemas-decision"
  },
  {
    number: "03",
    title: "AI and management transformation",
    text: "Improve concrete processes with controlled pilots, human oversight, measurable outcomes and responsible governance.",
    href: "/services/ia-transformacion-gestion"
  }
];

const openWork = [
  { label: "Territorial data", title: "DataPerú", text: "1,891 municipal profiles, maps, investment portfolios and contextual indicators.", href: "/dataperu" },
  { label: "Flagship study", title: "Peru Municipal Landscape 2025", text: "An executive reading of capacity, resources and institutional variation across local governments.", href: "/dataperu/panorama-municipal-2025" },
  { id: "elections", label: "Electoral intelligence", title: "Planómetro 2026", text: "An auditable corpus for exploring 36 government plans and 2,742 operational proposals.", href: "/electoral/planometro-2026" },
  { label: "Responsible AI", title: "AI Governance Lab", text: "A practical tool to assess value, readiness, risk and controls before building a pilot.", href: "/products/ai-governance-lab" }
];

const method = [
  ["01", "Frame the decision", "Define the question, users, constraints and outcome before selecting a method."],
  ["02", "Build the evidence", "Combine public sources, institutional data, fieldwork and domain knowledge."],
  ["03", "Design for use", "Translate analysis into a report, map, dashboard, protocol or working system."],
  ["04", "Transfer capacity", "Document sources, rules and operating routines so teams can sustain the result."]
];

export default function EnglishLandingPage() {
  return (
    <div lang="en">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "English", path: "/en" }])} />

      <section className="overflow-hidden pb-16 pt-12 md:pb-24 md:pt-16">
        <Container>
          <div className="grid gap-7 lg:grid-cols-[1fr_0.46fr] lg:items-end lg:gap-12">
            <Heading as="h1" size="display" className="max-w-[15ch]">Solutions for better decisions</Heading>
            <div className="lg:pb-2">
              <p className="max-w-[32ch] text-balance text-lg leading-relaxed text-ink/80">We help governments and businesses decide where to invest and measure the results of their projects.</p>
              <Button href="#topics" className="mt-6 rounded-full px-6">View our analyses</Button>
              <a href={`mailto:${siteConfig.email}?subject=Project%20meeting%20request`} className="mt-2 block w-fit py-2 text-sm font-medium underline decoration-ink/30 underline-offset-4 hover:decoration-ink">Request a meeting</a>
            </div>
          </div>
          <figure className="group relative mt-14 overflow-hidden rounded-[1.5rem] border border-ink/10 shadow-visual md:mt-20">
            <Image src="/images/noam-decision-room.jpg" alt="A decision team reviewing a territorial map and management indicators" width={1672} height={941} priority sizes="(max-width: 768px) 100vw, 1160px" className="aspect-[1.15/1] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.018] sm:aspect-[1.9/1] lg:aspect-[2.35/1]" />
          </figure>

        </Container>
      </section>

      <Section id="topics" className="scroll-mt-16">
        <Container>
          <Heading size="xl">Peru in data</Heading>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {Object.entries(analyses).map(([slug, item]) => (
              <article key={slug} className="grid gap-3 py-7 md:grid-cols-[1fr_1.6fr] md:gap-12">
                <h3 className="text-xl font-medium tracking-tight md:text-2xl">{item.title}</h3>
                <div>
                  <p className="max-w-2xl leading-7 text-ink/75">{item.summary}</p>
                  <NextLink href={`/analisis/${slug}#datos`} hrefLang="es" prefetch={false}
                    className="mt-3 inline-block text-sm font-medium text-rust underline underline-offset-4 hover:text-ink">
                    View charts in Spanish<span className="sr-only">: {item.title}</span>
                  </NextLink>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="services" className="scroll-mt-16 border-y border-border bg-panel/45">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.42fr_1fr] lg:gap-20"><div><Eyebrow>What we do</Eyebrow><Heading size="xl">Research, monitoring and AI</Heading><p className="mt-5 text-sm leading-7 text-ink/65">Explore our services in Spanish or contact us in English to discuss your project.</p></div><div className="divide-y divide-border border-y border-border">{capabilities.map((capability) => <NextLink key={capability.number} href={capability.href} hrefLang="es" className="group grid gap-4 py-7 sm:grid-cols-[42px_0.55fr_1fr] sm:items-start"><span className="font-mono text-[10px] text-rust">{capability.number}</span><h2 className="text-xl font-medium tracking-[-0.025em] text-ink">{capability.title}</h2><p className="text-sm leading-6 text-ink/65">{capability.text}</p></NextLink>)}</div></div>
        </Container>
      </Section>

      <Section id="sectors" className="scroll-mt-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.42fr_1fr] lg:gap-20"><div><Eyebrow>Who we work for</Eyebrow><Heading size="xl">Governments, businesses and nonprofits</Heading></div><div className="grid gap-4 sm:grid-cols-2"><article className="rounded-[1.25rem] bg-[#15211d] p-7 text-white md:p-8"><Landmark className="h-5 w-5 text-[#d9a48f]" /><h2 className="mt-12 text-3xl font-medium tracking-[-0.04em]">Governments and public programs</h2><p className="mt-4 text-sm leading-7 text-white/62">From small municipalities to regional governments and national implementation systems.</p><ul className="mt-7 space-y-3 text-sm text-white/72">{["Territorial priorities", "Investment and service monitoring", "Evaluation and public management"].map((item) => <li key={item} className="flex gap-2"><Check className="mt-1 h-3.5 w-3.5 text-[#d9a48f]" />{item}</li>)}</ul></article><article className="rounded-[1.25rem] bg-rust p-7 text-white md:p-8"><Building2 className="h-5 w-5 text-white/70" /><h2 className="mt-12 text-3xl font-medium tracking-[-0.04em]">Companies and organizations</h2><p className="mt-4 text-sm leading-7 text-white/68">For investment, expansion, infrastructure, services, impact and territorial risk decisions.</p><ul className="mt-7 space-y-3 text-sm text-white/78">{["Territorial intelligence", "Market and stakeholder research", "Environment and impact monitoring"].map((item) => <li key={item} className="flex gap-2"><Check className="mt-1 h-3.5 w-3.5 text-white/75" />{item}</li>)}</ul></article></div></div>
        </Container>
      </Section>

      <Section id="evidence" className="scroll-mt-16 border-y border-border bg-[#15211d] text-white">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"><div><Eyebrow className="text-[#d9a48f]">Open work</Eyebrow><Heading size="xl" className="max-w-3xl text-white">Data and tools for Peru</Heading></div><p className="max-w-lg text-sm leading-7 text-white/56">Explore municipal budgets, election proposals and tools for assessing AI projects.</p></div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-md bg-white/12 sm:grid-cols-2">{openWork.map((item) => <NextLink id={item.id} key={item.href} href={item.href} hrefLang="es" className="group scroll-mt-20 bg-[#1b2d27] p-6 transition-colors hover:bg-[#20372f] md:p-8"><div className="flex items-center justify-between"><span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#d9a48f]">{item.label}</span><BarChart3 className="h-4 w-4 text-white/35" /></div><h2 className="mt-10 text-2xl font-medium tracking-[-0.035em] text-white">{item.title}</h2><p className="mt-3 text-sm leading-6 text-white/55">{item.text}</p><span className="mt-7 inline-flex items-center gap-2 text-sm text-white/75">Open in Spanish</span></NextLink>)}</div>
        </Container>
      </Section>

      <Section id="courses" className="scroll-mt-16 border-b border-border">
        <Container>
          <div className="grid gap-7 lg:grid-cols-[0.42fr_1fr] lg:gap-20">
            <Heading size="xl">Courses for teams</Heading>
            <div className="max-w-2xl space-y-5 leading-7 text-ink/80">
              <p>Our courses for companies and public agencies use real cases from your team’s work.</p>
              <ul className="grid gap-2 text-base text-ink sm:grid-cols-2">
                {teamCourses.map(course => (
                  <li key={course.slug} className="border-t border-border py-2">{course.titleEn}</li>
                ))}
              </ul>
              <NextLink href="/cursos" hrefLang="es" className="inline-block text-sm text-rust underline underline-offset-4">View the catalog in Spanish</NextLink>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="about" className="scroll-mt-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.42fr_1fr] lg:gap-20"><div><Eyebrow>How we work</Eyebrow><Heading size="xl">About us</Heading><p className="mt-5 max-w-sm leading-7 text-ink/75">NOAM is a research and data consultancy based in Lima, Peru. We work with governments, companies and nonprofits.</p></div><ol className="divide-y divide-border border-y border-border">{method.map(([number, title, text]) => <li key={number} className="grid gap-4 py-6 sm:grid-cols-[46px_0.4fr_1fr]"><span className="font-mono text-[10px] text-rust">{number}</span><h2 className="text-lg font-medium text-ink">{title}</h2><p className="text-sm leading-6 text-ink/65">{text}</p></li>)}</ol></div>
        </Container>
      </Section>

      <Section className="border-y border-border bg-[#ded9cc]">
        <Container><div className="grid gap-10 lg:grid-cols-[0.42fr_1fr] lg:items-end lg:gap-20"><div><Eyebrow>Our standard</Eyebrow><Heading size="xl">Sources and methods</Heading></div><div><p className="max-w-2xl text-base leading-8 text-ink/68">Sources, transformations, assumptions and limitations should be visible. We distinguish observed data, derived indicators, estimates and editorial demonstrations, and we do not invent clients, results or testimonials.</p><div className="mt-7 flex flex-wrap gap-3"><Button href="/transparency" variant="secondary">Transparency policy in Spanish</Button><Button href="mailto:contacto@noam.pe?subject=International%20inquiry%20for%20NOAM" variant="ghost" className="gap-2">Contact NOAM</Button></div></div></div></Container>
      </Section>
    </div>
  );
}
