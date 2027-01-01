import type { Metadata } from "next";
import { Button, Container, Section } from "@/components/ui";
import { newsletterTokenSchema } from "@/lib/newsletter-validation";
import { confirmNewsletterAction } from "../actions";

export const metadata: Metadata = { title: "Confirmar suscripción", robots: { index: false, follow: false }, referrer: "no-referrer" };

export default async function ConfirmNewsletterPage({ searchParams }: { searchParams: Promise<{ token?: string; status?: string }> }) {
  const { token, status } = await searchParams;
  if (status === "unavailable") return (
    <Section className="pt-20">
      <Container className="max-w-site-sm text-center">
        <h1 className="text-4xl font-medium text-ink">No pudimos confirmar tu suscripción</h1>
        <p className="mt-5">Vuelve a abrir el enlace de tu correo en unos minutos. Si ya pasaron 24 horas, solicita otro.</p>
        <Button href="/newsletter" className="mt-8">Solicitar otro enlace</Button>
      </Container>
    </Section>
  );
  if (status === "confirmed") return <Section className="pt-20"><Container className="max-w-site-sm text-center"><h1 className="text-5xl font-medium tracking-[-0.04em] text-ink">Suscripción confirmada</h1><p className="mt-5 text-sm leading-7 text-ink/68">Recibirás el próximo newsletter en tu correo. Puedes darte de baja en cada envío.</p><Button href="/evidence" className="mt-8">Explorar evidencia</Button></Container></Section>;
  const valid = newsletterTokenSchema.safeParse(token).success;
  if (!valid || status === "invalid") return <Section className="pt-20"><Container className="max-w-site-sm text-center"><h1 className="text-4xl font-medium tracking-[-0.04em] text-ink">El enlace no es válido o ya fue utilizado</h1><Button href="/newsletter" className="mt-8">Solicitar un nuevo enlace</Button></Container></Section>;
  return <Section className="pt-20"><Container className="max-w-site-sm text-center"><h1 className="text-5xl font-medium tracking-[-0.04em] text-ink">Confirma que quieres recibir el newsletter de Noam</h1><form action={confirmNewsletterAction} className="mt-8"><input type="hidden" name="token" value={token} /><Button type="submit">Confirmar suscripción</Button></form></Container></Section>;
}
