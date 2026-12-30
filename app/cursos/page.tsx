import { Plus } from "lucide-react";
import { WhatsAppLink } from "@/components/commercial/whatsapp-link";
import { Container, Heading, Section } from "@/components/ui";
import { courseCatalog, courses, teamCourses } from "@/lib/courses";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  ...courseCatalog,
  path: "/cursos"
});

export default function CoursesPage() {
  return (
    <Section className="pt-12 md:pt-20">
      <Container>
        <header className="flex flex-col items-start gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:pb-14">
          <div>
            <Heading as="h1" size="xl">Cursos disponibles</Heading>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/80">
              Capacitamos a equipos de empresas y entidades públicas con ejercicios basados en su trabajo diario.
            </p>
          </div>
          <WhatsAppLink
            context="los precios y horarios de los cursos para el equipo de mi organización"
            analyticsTarget="cursos:consulta"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-accent px-5 py-2 text-sm font-medium text-accent-ink transition-colors hover:bg-accent/90"
          >
            Consultar precios y horarios<span className="sr-only"> por WhatsApp</span>
          </WhatsAppLink>
        </header>

        <ul className="divide-y divide-border border-y border-border">
          {teamCourses.map((course) => (
            <li key={course.slug} id={course.slug} className="grid scroll-mt-20 items-start gap-3 py-7 md:grid-cols-[2fr_3fr] md:gap-8 md:py-9 lg:gap-12">
              <Heading size="md">{course.title}</Heading>
              <div>
                <p className="leading-7 text-ink/80">{course.description}</p>
                <details className="group mt-1">
                  <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 text-sm font-medium text-ink hover:text-rust [&::-webkit-details-marker]:hidden">
                    <Plus className="h-4 w-4 group-open:rotate-45 motion-safe:transition-transform" aria-hidden />
                    Temario y práctica<span className="sr-only"> de {course.title}</span>
                  </summary>
                  <div className="mt-2 border-l-2 border-rust/50 pl-5 text-sm leading-6">
                    <ul className="list-disc space-y-1 pl-4 marker:text-rust">
                      {course.topics.map((topic) => <li key={topic}>{topic}</li>)}
                    </ul>
                    <p className="mt-4"><strong className="font-semibold">Práctica: </strong>{course.exercise}</p>
                  </div>
                </details>
              </div>
            </li>
          ))}
        </ul>

        {courses.map((course) => (
          <article key={course.href} className="mt-14 rounded-lg bg-accent text-white p-6 md:grid md:grid-cols-[1fr_auto] md:items-center md:gap-12 md:p-12">
            <div>
              <Heading size="lg" className="text-white">
                <a href={course.href} className="underline-offset-4 hover:underline">{course.title}</a>
              </Heading>
              <p className="mt-4 text-sm leading-6 text-white/75">{course.program}</p>
            </div>
            <a href={course.href} className="mt-6 inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-medium text-ink hover:bg-panel md:mt-0">Abrir presentación</a>
          </article>
        ))}
      </Container>
    </Section>
  );
}
