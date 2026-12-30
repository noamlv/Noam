import { NewsletterSignup } from "@/components/newsletter/newsletter-signup";
import { Container, Heading, Section } from "@/components/ui";
import { buildMetadata } from "@/lib/seo";
import NextLink from "next/link";
import { getLatestBriefEdition } from "@/lib/brief";

export const metadata = buildMetadata({
  title: "Suscripción al Brief NOAM",
  description: "Una selección editorial sobre gestión pública, territorio, elecciones, datos e inteligencia artificial aplicada.",
  path: "/newsletter"
});

export default async function NewsletterPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const latest = getLatestBriefEdition();
  const errorText = error === "rate" ? "Alcanzaste el límite temporal de intentos. Prueba más tarde." : error === "unavailable" ? "La suscripción no está disponible en este momento." : error === "validation" ? "Revisa el email, los temas y el consentimiento." : null;
  return (
    <>
      <Section className="pt-14 md:pt-20">
        <Container className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Heading as="h1" size="xl" className="max-w-[15ch]">Recibe las publicaciones de NOAM</Heading>
            <p className="mt-6 max-w-md leading-7 text-ink/75">
              El Brief reúne análisis, datos y herramientas para gobiernos y empresas. Te enviaremos como máximo una edición por semana.
            </p>
            <NextLink href={`/brief/${latest.slug}`} className="mt-8 block max-w-md border-t border-border pt-5 hover:text-rust">
              <span className="text-sm text-muted">Última edición</span>
              <span className="mt-2 block text-xl font-medium tracking-tight underline decoration-ink/25 underline-offset-4">{latest.title}</span>
            </NextLink>
          </div>
          <div>
            {errorText && <p role="alert" className="mb-4 text-sm text-rust">{errorText}</p>}
            <NewsletterSignup />
          </div>
        </Container>
      </Section>
    </>
  );
}
