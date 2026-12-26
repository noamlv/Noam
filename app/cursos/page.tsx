import { Plus } from "lucide-react";
import Image from "next/image";
import NextLink from "next/link";
import { WhatsAppLink } from "@/components/commercial/whatsapp-link";
import { Container, Heading, Section } from "@/components/ui";
import { courses, individualCourses } from "@/lib/courses";
import { noamProfile } from "@/lib/profile";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Cursos individuales con Noam López Villanes",
  description: "Clases individuales de gestión pública, políticas públicas, inteligencia artificial e investigación. Elige un curso y consulta el precio y los horarios.",
  path: "/cursos"
});

export default function CoursesPage() {
  return (
    <Section className="pt-12 md:pt-20">
      <Container>
        <div className="grid gap-8 pb-10 lg:grid-cols-[1.55fr_1fr] lg:items-end lg:gap-14 lg:pb-16">
          <div>
            <Heading as="h1" size="xl">Cursos disponibles</Heading>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink/80">
              Clases individuales para gestores públicos. Trabaja con un caso de tu entidad y prepara un plan, un informe o un tablero para tu equipo.
            </p>
          </div>
          <div className="flex items-center gap-5">
            <Image src={noamProfile.photo} alt="" width={96} height={120} loading="eager" sizes="(min-width: 640px) 96px, 76px"
              className="aspect-[4/5] w-[76px] shrink-0 rounded-md object-cover sm:w-24" />
            <div>
              <p className="text-lg font-medium tracking-tight">{noamProfile.name}</p>
              <p className="mt-1 text-sm leading-6 text-muted">Docente en la PUCP y la Universidad del Pacífico. Exdirector en los ministerios de Trabajo y del Interior.</p>
              <NextLink href="/cv#docencia" className="mt-2 inline-block text-sm font-medium text-rust underline-offset-4 hover:underline">Ver trayectoria docente</NextLink>
            </div>
          </div>
        </div>

        <ul className="divide-y divide-border border-y border-border">
          {individualCourses.map((course) => (
            <li key={course.slug} id={course.slug} className="grid scroll-mt-20 items-start gap-3 py-7 md:grid-cols-[1fr_1.4fr_auto] md:gap-8 md:py-9 lg:gap-12">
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
              <WhatsAppLink
                context={`el precio y los horarios de las clases individuales de «${course.title}» con Noam López`}
                analyticsTarget={`cursos:${course.slug}:clase`}
                className="inline-flex min-h-11 w-fit items-center gap-2 whitespace-nowrap rounded-full border border-border-strong px-4 text-sm font-medium text-ink transition-colors hover:bg-accent hover:text-white"
              >
                Consultar precio y horarios<span className="sr-only"> de {course.title} por WhatsApp</span>
              </WhatsAppLink>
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
