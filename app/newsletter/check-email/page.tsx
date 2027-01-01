import type { Metadata } from "next";
import { Button, Container, Section } from "@/components/ui";
import { NewsletterEmailLink } from "@/components/newsletter/newsletter-signup";

export const metadata: Metadata = { title: "Revisa tu correo | Noam", robots: { index: false, follow: false } };

export default function CheckEmailPage() {
  return (
    <Section className="pt-20">
      <Container className="max-w-site-sm text-center">
        <h1 className="text-4xl font-medium tracking-[-0.04em] text-ink md:text-5xl">Revisa tu correo</h1>
        <p className="mx-auto mt-5 max-w-xl leading-7 text-ink/80">
          Si la dirección requiere confirmación, abre el enlace del último correo de Noam y pulsa «Confirmar suscripción» antes de 24 horas.
          Si ya recibes el newsletter, no tienes que hacer nada.
        </p>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-muted">
          Si no recibes el mensaje en 10 minutos, revisa el correo no deseado o vuelve a intentarlo.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/newsletter" variant="secondary">Volver a intentarlo</Button>
          <NewsletterEmailLink />
        </div>
      </Container>
    </Section>
  );
}
