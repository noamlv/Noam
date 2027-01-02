import styles from "./home.module.css";
import NextLink from "next/link";
import { HomeHighlights } from "@/components/content/home-highlights";
import { ResourceThumb } from "@/components/content/resource-thumb";
import { TerritoryEntry } from "@/components/dataperu/territory-entry";
import { Button, Container, Heading, Section } from "@/components/ui";
import { serviceLines } from "@/lib/brand-content";
import { getFeaturedContent } from "@/lib/content";
import { getInstitutionalCases } from "@/lib/institutional-cases";
import { siteCatalog } from "@/lib/site-catalog";
import { siteLanguage, translatedPath } from "@/lib/site-languages";

export async function HomeSections({ path }: { path: string }) {
  const language = siteLanguage(path);
  const t = siteCatalog(language.id);
  const original = siteCatalog("es");
  const titles = new Map([ "h50", "h51", "h52", "h53", "h62", "h63", "h64", "h74", "h75", "h76", "h77", "h78", "h79" ].map(key => {
    const id = key as keyof typeof original;
    return [original[id], t[id]] as const;
  }));
  // Untranslated new publications must keep their original title.
  const title = (text: string) => titles.has(text) ? titles.get(text) : <span lang="es">{text}</span>;
  const spanish = language.id === "es" ? {} : { hrefLang: "es", title: t.n38 };
  const entryPoints = [
    {
      title: t.h66,
      description: t.h67,
      href: "/sectors/public-sector"
    },
    {
      title: t.h68,
      description: t.h69,
      href: "/sectors/companies"
    },
    {
      title: t.h70,
      description: t.h71,
      href: "/dataperu"
    }
  ];

  const exploreLinks = [
    { title: t.h5, description: t.h6, href: "/dataperu/agendas-territoriales" },
    { title: t.h7, description: t.h8, href: "/dataperu/municipios" },
    { title: t.h9, description: t.h10, href: "/dataperu/inversiones" },
    { title: t.h11, description: t.h12, href: "/dataperu/analisis" }
  ];

  const publications = [
    { title: t.h4, description: t.h57, href: "/dataperu" },
    { title: t.h58, description: t.h59, href: "/barometro-ciudadano" },
    { title: t.h11, description: t.h61, href: "/dataperu/analisis" }
  ];

  const [insights, indicators, institutionalCases] = await Promise.all([
    getFeaturedContent("insights", 2),
    getFeaturedContent("indicators", 1),
    getInstitutionalCases()
  ]);
  const resources = [...insights, ...indicators]
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
    .slice(0, 3);

  return (
    <>
      <HomeHighlights locale={language.id} />
      <section className="noam-cover-width pb-16 pt-5 md:pb-24 md:pt-8">
        <h2 className="mb-1 text-[clamp(30px,2.6vw,40px)] font-semibold tracking-[-.048em] text-ink md:mb-5">{t.h4}</h2>
        <div className="grid divide-y divide-border md:grid-cols-2 md:gap-x-8 md:divide-y-0 lg:grid-cols-4">
          {exploreLinks.map((link) => (
            <NextLink {...spanish} key={link.href} href={link.href} data-analytics-event="cta_click" data-analytics-target={link.href} className="group py-4 md:py-2">
              <h3 className={`${styles.link} text-[clamp(16px,1.26vw,19px)] font-semibold leading-6 tracking-tight`}>{link.title}</h3>
              <p className="mt-1.5 text-[15px] leading-6 text-muted">{link.description}</p>
            </NextLink>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3 text-sm leading-6">
          <p>{t.h13}</p>
          <NextLink href={translatedPath("/contact?interest=demo-observatorio&from=/", language)} prefetch={false} className={styles.link}>{t.h14}</NextLink>
        </div>
      </section>

      <Section className="border-y border-border bg-[#ded9cc]">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1fr] lg:gap-8">
            <div className="relative overflow-hidden rounded-[1.25rem] bg-[#15211d] p-7 text-white md:p-10">
              <div className="relative flex h-full flex-col">
                <h2 className="max-w-[14ch] text-4xl font-medium leading-[1.02] tracking-[-0.05em] md:text-5xl">{t.h15}</h2>
                <p className="mt-6 max-w-xl text-sm leading-7 text-white/62">{t.h16}</p>
                <div className="mt-auto flex flex-wrap gap-3 pt-10">
                  <Button href="/electoral/erm-2026" analyticsEvent="cta_click" analyticsTarget="home:erm-2026" variant="secondary" className="rounded-full border-white bg-white text-ink">{t.h17}</Button>
                </div>
              </div>
            </div>
            <TerritoryEntry labels={{ h18: t.h18, h19: t.h19, h20: t.h20, h21: t.h21, h47: t.h47, n30: t.n30 }} />
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Heading size="xl">{t.h48}</Heading>
            <Button href="/cases" variant="ghost" className="gap-2">{t.h49}</Button>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {institutionalCases.map((item) => (
              <NextLink {...spanish} key={item.slug} href={item.url} className="group flex flex-col overflow-hidden rounded-lg border border-border bg-white transition-colors hover:border-rust">
                <ResourceThumb item={item} className="h-32" />
                <div className="flex flex-1 items-center justify-between gap-3 border-t border-border px-5 py-4">
                  <h3 className={`${styles.link} text-lg font-medium leading-tight tracking-tight`}>{title(item.title)}</h3>

                </div>
              </NextLink>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="border-y border-border bg-[#ded9cc]">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Heading size="xl">{t.h54}</Heading>
            <Button href={translatedPath("/evidence", language)} variant="ghost" className="justify-start gap-2 !text-ink">{t.h55}</Button>
          </div>
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {publications.map((publication) => (
              <article key={publication.href} className="flex flex-col rounded-[1.25rem] border border-border bg-white p-7 md:p-8">
                <h3 className="text-3xl font-medium tracking-tight text-ink"><NextLink {...spanish} className={styles.link} href={publication.href}>{publication.title}</NextLink></h3>
                <p className="mt-3 text-sm leading-7 text-muted">{publication.description}</p>
              </article>
            ))}
          </div>
          <ul className="mt-9 divide-y divide-ink/20 border-y border-ink/20">
            {resources.map((item) => (
              <li key={item.url}>
                <NextLink {...spanish} href={item.url} className={`${styles.link} block py-5 text-lg font-medium leading-snug tracking-tight`}>
                  {title(item.title)}
                </NextLink>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.48fr_1fr] lg:gap-20">
            <div>
              <Heading size="xl">{t.h65}</Heading>
            </div>
            <div className="divide-y divide-border border-y border-border">
              {entryPoints.map((entry) => (
                <NextLink {...spanish} key={entry.href} href={entry.href} className="group block py-5">
                  <span className={`${styles.link} text-xl font-medium tracking-tight md:text-2xl`}>{entry.title}</span>
                  <span className="mt-2 block max-w-2xl text-sm leading-6 text-muted">{entry.description}</span>
                </NextLink>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section id="servicios" className="border-y border-border bg-panel/45">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Heading size="xl">{t.h72}</Heading>
            <Button href="/solutions" variant="ghost">{t.h73}</Button>
          </div>
          <ul className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
            {serviceLines.map((service) => (
              <li key={service.slug} className="border-t border-rust">
                <NextLink {...spanish} href={`/services/${service.slug}`} className="group block py-5">
                  <h3 className={`${styles.link} text-xl font-medium leading-tight tracking-tight md:text-2xl`}>{title(service.title)}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{title(service.promise)}</p>
                </NextLink>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section className="pb-0">
        <Container>
          <div className="relative overflow-hidden rounded-[1.5rem] bg-rust px-6 py-12 text-white md:px-12 md:py-16">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border-[56px] border-white/10" />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_1fr] md:items-end">
              <div><h2 className="max-w-3xl text-3xl font-medium leading-tight tracking-[-0.045em] md:text-5xl">{t.h80}</h2></div>
              <div className="flex flex-wrap gap-3"><Button href="/diagnostico" variant="ghost" className="!text-white/90 hover:!text-white">{t.h81}</Button><Button href={translatedPath("/contact?interest=reunion&from=/", language)} analyticsEvent="cta_click" analyticsTarget="home:final-contact" variant="secondary" className="rounded-full border-white bg-white px-6 text-ink">{t.h3}</Button></div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
