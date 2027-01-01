import NextLink from "next/link";
import { securityPath } from "@/lib/seguridad-topics";
import { Container, Heading, Section } from "@/components/ui";
import { analysisLibrary } from "@/lib/analysis-library";
import { courses } from "@/lib/courses";
import { talks } from "@/lib/profile-resources";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Mapa del sitio",
  description: "Encuentra análisis del Perú, perfiles municipales, estudios, cursos y servicios de Noam.",
  path: "/mapa-del-sitio"
});

const sections: { title: string; links: string[][] }[] = [
  {
    title: "Análisis por tema",
    links: [
      ["/dataperu/analisis", "Análisis de DataPerú"],
      [securityPath, "Seguridad en el Perú"],
      ["/dataperu/deporte", "Deporte en el Perú"],
      ...analysisLibrary.map(item => [`/analisis/${item.slug}`, item.title])
    ]
  },
  {
    title: "Departamentos y municipios",
    links: [
      ["/dataperu", "DataPerú"],
      ["/dataperu/departamentos", "Perfiles departamentales"],
      ["/dataperu/municipios", "Perfiles municipales"],
      ["/dataperu/mapa", "Mapa del Perú"],
      ["/dataperu/inversiones", "Inversión pública"],
      ["/dataperu/panorama-municipal-2025", "Panorama municipal 2025"]
    ]
  },
  {
    title: "Elecciones y opinión pública",
    links: [
      ["/electoral", "Análisis electoral"],
      ["/electoral/erm-2026", "Agenda de gestión regional y municipal"],
      ["/electoral/planometro-2026", "Planómetro 2026"],
      ["/barometro-ciudadano", "Barómetro ciudadano"]
    ]
  },
  {
    title: "Estudios y herramientas",
    links: [
      ["/insights", "Publicaciones"],
      ["/indicators", "Indicadores"],
      ["/products", "Productos"],
      ["/toolkits", "Guías y plantillas"],
      ["/resources", "Recursos y datos abiertos"],
      ["/brief", "Ediciones del newsletter"],
      ["/newsletter", "Suscribirse al newsletter"]
    ]
  },
  {
    title: "Cursos y ponencias",
    links: [
      ["/cursos", "Cursos para empresas y entidades públicas"],
      ...[...courses, ...talks].map(item => [item.href, item.title])
    ]
  },
  {
    title: "Servicios",
    links: [
      ["/services", "Todos los servicios"],
      ["/services/estudios-diagnosticos-evaluacion", "Estudios y evaluación"],
      ["/services/observatorios-sistemas-decision", "Observatorios y sistemas de decisión"],
      ["/services/ia-transformacion-gestion", "IA para la gestión"],
      ["/sectors", "Sectores"],
      ["/contratar-analisis-datos", "Cómo preparar un estudio"],
      ["/muestras", "Ejemplos de informes y herramientas"]
    ]
  },
  {
    title: "Noam",
    links: [
      ["/", "Inicio"],
      ["/about", "Nosotros"],
      ["/cv", "Trayectoria de Noam López Villanes"],
      ["/como-trabajamos", "Cómo trabajamos"],
      ["/cases", "Experiencia"],
      ["/evidence", "Evidencia"],
      ["/en", "English"]
    ]
  },
  {
    title: "Contacto y políticas",
    links: [
      ["/contact", "Contáctanos"],
      ["/diagnostico", "Describir mi consulta"],
      ["/transparency", "Transparencia"],
      ["/privacy", "Privacidad"],
      ["/terms", "Términos de uso"]
    ]
  }
];

export default function SiteMapPage() {
  return (
    <Section>
      <Container>
        <Heading as="h1" size="xl">Mapa del sitio</Heading>
        <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-16">
          {sections.map(({ title, links }) => (
            <section key={title} className="border-t border-border pt-5">
              <h2 className="mb-3 text-xl font-medium tracking-tight">{title}</h2>
              <ul>
                {links.map(([href, label]) => (
                  <li key={href}>
                    <NextLink href={href} prefetch={false}
                      className="block w-fit py-2 text-[15px] leading-6 text-ink/80 underline-offset-4 hover:text-rust hover:underline">
                      {label}
                    </NextLink>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Container>
    </Section>
  );
}
