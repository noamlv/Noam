import NextLink from "next/link";
import { CrimeComparison } from "@/components/dataperu/security-charts";
import { JsonLd } from "@/components/seo/json-ld";
import { Container, Heading } from "@/components/ui";
import { securityReport } from "@/lib/seguridad";
import { observatory, securityPath, securityTopics } from "@/lib/seguridad-topics";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

const title = "Seguridad en el Perú";
const link = "underline underline-offset-4 decoration-current/40 hover:decoration-current";
export const metadata = buildMetadata({ title, path: securityPath,
  description: "Compara denuncias de robo, hurto, extorsión y estafa por región. Consulta las cifras de victimización, violencia, recursos policiales y gasto municipal."
});

function StreetGrid() {
  return <svg viewBox="0 0 620 420" aria-hidden className="pointer-events-none absolute -right-16 top-0 -z-10 h-full w-auto opacity-15 md:-right-32 md:opacity-60 lg:right-0 lg:opacity-100">
    <defs>
      <pattern id="blocks" width="78" height="114" patternUnits="userSpaceOnUse" patternTransform="rotate(-29)">
        <path d="M3 3h72v34H3zM3 43h34v68H3zM43 43h32v68H43z" fill="#21443a" stroke="#578374" />
      </pattern>
      <linearGradient id="fade"><stop stopColor="#142c26" /><stop offset="1" stopColor="#142c26" stopOpacity="0" /></linearGradient>
    </defs>
    <path fill="url(#blocks)" d="M0 0H620V420H0Z" />
    <g fill="none">
      <path d="M72 -45C180 75 126 162 266 252S345 425 561 474" stroke="#142c26" strokeWidth="61" />
      <path d="M72 -45C180 75 126 162 266 252S345 425 561 474" stroke="#61988b" strokeWidth="40" />
      <path d="M-15 365L407 131L543 -45M319 449L427 174L670 240" stroke="#142c26" strokeWidth="30" />
      <path d="M-15 365L407 131L543 -45M319 449L427 174L670 240" stroke="#dd7953" strokeWidth="16" />
      <circle cx="415" cy="144" r="85" fill="#142c26" stroke="#142c26" strokeWidth="28" />
      <circle cx="415" cy="144" r="85" stroke="#dd7953" strokeWidth="16" />
      {[26, 45, 64, 85, 149, 211].map(r => <circle key={r} cx="415" cy="144" r={r} stroke="#f6d7b2" strokeWidth="1.3" opacity={r > 90 ? 0.55 : 1} />)}
      <path d="M329 144h172M415 59v170" stroke="#f6d7b2" />
      <circle cx="415" cy="144" r="12" fill="#f6d7b2" />
      <circle cx="286" cy="198" r="7" fill="#f6d7b2" />
      <circle cx="418" cy="418" r="7" fill="#f6d7b2" />
    </g>
    <path d="M0 0H245V420H0Z" fill="url(#fade)" />
  </svg>;
}

export default function SecurityPage() {
  const focus = securityReport("3-7");
  return <>
    <JsonLd data={breadcrumbJsonLd([{ name: "Inicio", path: "/" }, { name: "DataPerú", path: "/dataperu" }, { name: title, path: securityPath }])} />
    <section className="relative isolate overflow-hidden bg-[#142c26] text-white">
      <StreetGrid />
      <Container className="py-14 md:py-20">
        <NextLink href="/dataperu" className={link}>DataPerú</NextLink>
        <Heading as="h1" size="display" className="mt-8 max-w-[11ch] text-white">{title}</Heading>
        <p className="mt-5 max-w-sm text-lg leading-7 text-white/90">Denuncias, seguridad en el barrio y recursos de la Policía y los municipios.</p>
        <a href="#temas" className={"mt-7 inline-block font-medium " + link}>Ver todos los temas</a>
      </Container>
    </section>
    <Container as="section" className="grid items-center gap-9 py-12 md:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
      <div>
        <Heading>La extorsión en Piura y Tumbes</Heading>
        <p className="mt-5 max-w-xl text-lg leading-8">Entre enero y noviembre de 2026, las denuncias por extorsión crecieron un 49,6 % en Tumbes y cayeron un 58,2 % en Piura respecto de los mismos meses de 2025.</p>
        <p className="mt-4 text-sm leading-6 text-muted">El SIDPOL agrupa estas denuncias según la fecha en que ocurrieron los hechos.</p>
        <NextLink href={securityPath + "/regiones"} className={"mt-6 inline-block font-medium text-rust " + link}>Comparar denuncias y recursos por región</NextLink>
      </div>
      <CrimeComparison chart={focus.charts[0]} />
    </Container>
    <section id="temas" className="scroll-mt-16 bg-panel/60 py-12 md:py-20">
      <Container>
        <Heading>Temas de seguridad</Heading>
        <nav aria-label="Temas de seguridad" className="mt-8 grid gap-x-12 md:grid-cols-2">
          {securityTopics.map(topic => <NextLink key={topic.slug} prefetch={false} href={securityPath + "/" + topic.slug}
            className="group border-t border-border py-6">
            <h3 className="text-2xl font-medium tracking-tight group-hover:text-rust group-hover:underline group-hover:underline-offset-4">{topic.title}</h3>
            <p className="mt-2 max-w-md leading-7 text-muted">{topic.description}</p>
          </NextLink>)}
        </nav>
      </Container>
    </section>
    <Container className="py-10"><a href={observatory} className={"text-rust " + link}>Indicadores del Observatorio Nacional de Seguridad Ciudadana</a></Container>
  </>;
}
