import { HomeSections } from "./home-sections";
import NextLink from "next/link";
import { Relieve } from "@/components/brand/Relieve";
import { JsonLd } from "@/components/seo/json-ld";
import { Button, Heading } from "@/components/ui";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { siteCatalog } from "@/lib/site-catalog";
import { homeAlternates } from "@/lib/site-languages";

const source = siteCatalog("es");

export const metadata = buildMetadata({
  title: source.h0,
  description: source.n43,
  path: "/",
  languages: homeAlternates
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Inicio", path: "/" }])} />

      <Relieve>
        <Heading as="h1" size="display">
          Soluciones para decidir mejor
        </Heading>
        <p>
          Ayudamos a gobiernos y empresas a decidir dónde invertir y a medir los resultados de sus proyectos.
        </p>
        <div>
          <Button href="/products" analyticsEvent="cta_click" analyticsTarget="home:tools">
            Conoce nuestras herramientas
          </Button>
          <NextLink href="/contact?interest=reunion&from=/" prefetch={false} data-analytics-event="cta_click" data-analytics-target="home:meeting">
            Solicitar una reunión
          </NextLink>
        </div>
      </Relieve>
      <HomeSections path="/" />
    </>
  );
}
