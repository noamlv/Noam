import { notFound } from "next/navigation";
import { Container, Heading, Section } from "@/components/ui";
import { profilePreviewLimit, talks } from "@/lib/profile-resources";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Ponencias de Noam López Villanes",
  description: "Presentaciones públicas de Noam López Villanes.",
  path: "/cv/ponencias"
});

export default function TalksPage() {
  if (talks.length <= profilePreviewLimit) notFound();
  return (
    <Section>
      <Container>
        <Heading as="h1" size="display">Ponencias</Heading>
        <ul className="mt-10 divide-y divide-border border-y border-border">
          {talks.map((talk) => (
            <li key={talk.href} className="py-6">
              <a href={talk.href} className="text-2xl font-medium text-ink hover:underline">{talk.title}</a>
              <p className="mt-2 text-sm text-muted">{talk.context}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
