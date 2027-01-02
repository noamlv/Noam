import { notFound } from "next/navigation";
import { Container, Heading, Section } from "@/components/ui";
import { About, Contact, Privacy } from "@/components/i18n/institution";
import { Evidence, Products, Services } from "@/components/i18n/collections";
import { buildMetadata } from "@/lib/seo";
import { catalogPages, siteCatalog } from "@/lib/site-catalog";
import { otherLanguages, translatedSections } from "@/lib/site-languages";

export const dynamicParams = false;
export function generateStaticParams() {
  return otherLanguages.flatMap(({ ruta }) =>
    translatedSections.map(section => ({ locale: ruta.slice(1), section }))
  );
}

type Props = { params: Promise<{ locale: string; section: string }> };
async function pageContent({ params }: Props) {
  const { locale, section } = await params;
  const language = otherLanguages.find(item => item.ruta === "/" + locale);
  const id = translatedSections.find(item => item === section);
  if (!language || !id) notFound();
  const t = siteCatalog(language.id);
  const pages = { services: Services, about: About, products: Products, evidence: Evidence, contact: Contact, privacy: Privacy };
  return { t, language, path: language.ruta + "/" + id, Content: pages[id], ...catalogPages(t)[id] };
}

export async function generateMetadata(props: Props) {
  const { title, description, language, path } = await pageContent(props);
  return buildMetadata({ title, description, path, locale: language.idioma });
}

export default async function Page(props: Props) {
  const { title, description, language, t, Content } = await pageContent(props);
  return (
    <div lang={language.idioma} className="[overflow-wrap:anywhere]">
      <Section>
        <Container>
          <Heading as="h1" size="display" className="max-w-5xl text-balance">{title}</Heading>
          <p className="mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-muted md:text-xl">{Content === Privacy ? t.v2 : description}</p>
        </Container>
      </Section>
      <Container className="space-y-16 md:space-y-24">
        <Content t={t} base={language.ruta} />
      </Container>
    </div>
  );
}
