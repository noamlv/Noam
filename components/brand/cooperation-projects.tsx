import NextLink from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, Eyebrow, Heading, Section } from "@/components/ui";
import type { ContentItem } from "@/types/content";

export function CooperationProjects({ items }: { items: ContentItem[] }) {
  if (!items.length) return null;
  return (
    <Section className="border-t border-border">
      <Container>
        <Eyebrow>Proyectos de cooperación</Eyebrow>
        {items.map((item) => (
          <NextLink key={item.url} href={item.url} className="group mt-5 grid gap-6 rounded-[1.25rem] border border-border bg-panel p-6 hover:border-border-strong md:grid-cols-2 md:p-9">
            <Heading size="lg">{item.title}</Heading>
            <div><p className="text-sm leading-7 text-ink/70">{item.description}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-rust">Ver proyecto y recursos <ArrowRight className="h-4 w-4" aria-hidden /></span>
            </div>
          </NextLink>
        ))}
      </Container>
    </Section>
  );
}
