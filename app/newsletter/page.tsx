import { NewsletterSignup } from "@/components/newsletter/newsletter-signup";
import { Container, Heading, Section } from "@/components/ui";
import { buildMetadata } from "@/lib/seo";
import NextLink from "next/link";
import { getLatestBriefEdition } from "@/lib/brief";

export const metadata = buildMetadata({
  title: "Newsletter de Noam",
  description: "Recibe por correo una nota breve sobre el Perú y una herramienta para consultar datos o evaluar un proyecto.",
  path: "/newsletter"
});

export default async function NewsletterPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const latest = getLatestBriefEdition();
  const errorText = error === "rate" ? "Alcanzaste el límite de intentos. Prueba en una hora."
    : error === "unavailable" ? "El formulario no está disponible. Puedes solicitar el newsletter por correo."
    : error === "validation" ? "Revisa tu correo electrónico y marca la casilla de consentimiento."
    : null;
  return (
    <>
      <Section className="pt-14 md:pt-20">
        <Container className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Heading as="h1" size="xl" className="max-w-[19ch]">Sé parte de nuestra comunidad</Heading>
            <p className="mt-6 max-w-md leading-7 text-ink/75">
              Una nota breve sobre el Perú y una herramienta para tu trabajo. Como máximo, un correo a la semana.
            </p>
            <NextLink href={`/brief/${latest.slug}`} className="mt-8 block max-w-md border-t border-border pt-5 hover:text-rust">
              <span className="text-sm text-muted">Última edición</span>
              <span className="mt-2 block text-xl font-medium tracking-tight underline decoration-ink/25 underline-offset-4">{latest.title}</span>
            </NextLink>
          </div>
          <div>
            {errorText && <p role="alert" className="mb-4 text-sm text-rust">{errorText}</p>}
            <NewsletterSignup emailOnly={error === "unavailable"} />
          </div>
        </Container>
      </Section>
    </>
  );
}
