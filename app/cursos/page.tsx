import { Container, Heading, Section } from "@/components/ui";
import { courses } from "@/lib/courses";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Cursos de Noam López Villanes",
  description: "Clases de Noam López Villanes con sus presentaciones, notas y fuentes.",
  path: "/cursos"
});

export default function CoursesPage() {
  return (
    <Section>
      <Container>
        <Heading as="h1" size="display">Cursos</Heading>
        <p className="mt-4 text-lg text-muted">Clases de Noam López Villanes</p>
        <ul className="mt-12 divide-y divide-border border-y border-border">
          {courses.map((course) => (
            <li key={course.href} className="grid gap-4 py-8 md:grid-cols-[1fr_2fr] md:gap-12 md:py-12">
              <p className="max-w-xs text-sm leading-6 text-muted">{course.program}</p>
              <div>
                <h2 className="max-w-xl text-3xl font-medium tracking-tight text-ink md:text-4xl">
                  <a href={course.href} className="decoration-rust underline-offset-4 hover:underline">{course.title}</a>
                </h2>
                <p className="my-5 max-w-xl leading-7 text-muted">{course.description}</p>
                <a href={course.href} className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-medium text-accent-ink hover:bg-rust">Abrir presentación</a>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
