import NextLink from "next/link";
import { notFound } from "next/navigation";
import { Relieve } from "@/components/brand/Relieve";
import { Button, Heading } from "@/components/ui";
import { buildMetadata } from "@/lib/seo";
import { siteCatalog } from "@/lib/site-catalog";
import { otherLanguages } from "@/lib/site-languages";
import { HomeSections } from "../home-sections";

export const dynamicParams = false;
const covers = otherLanguages.filter(language => language.id !== "en");
export function generateStaticParams() {
  return covers.map(language => ({ locale: language.ruta.slice(1) }));
}

type Props = { params: Promise<{ locale: string }> };
async function cover({ params }: Props) {
  const { locale } = await params;
  const language = covers.find(item => item.ruta === "/" + locale);
  if (!language) notFound();
  return { language, t: siteCatalog(language.id) };
}

export async function generateMetadata(props: Props) {
  const { language, t } = await cover(props);
  return buildMetadata({ title: t.h0, description: t.n43, path: language.ruta, locale: language.idioma });
}

export default async function Page(props: Props) {
  const { language, t } = await cover(props);
  return (
    <div lang={language.idioma} className="[overflow-wrap:anywhere]">
      <Relieve label={t.n0}>
        <Heading as="h1" size="display">{t.h0}</Heading>
        <p>{t.h1}</p>
        <div>
          <Button href={language.ruta + "/products"} analyticsEvent="cta_click" analyticsTarget="home:tools">{t.h2}</Button>
          <NextLink href={language.ruta + "/contact"} prefetch={false} data-analytics-event="cta_click" data-analytics-target="home:meeting">{t.h3}</NextLink>
        </div>
      </Relieve>
      <HomeSections path={language.ruta} />
    </div>
  );
}
