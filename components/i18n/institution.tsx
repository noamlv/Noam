import Image from "next/image";
import NextLink from "next/link";
import { WhatsAppLink } from "@/components/commercial/whatsapp-link";
import { Heading } from "@/components/ui";
import { noamProfile } from "@/lib/profile";
import { runtimeCapabilities } from "@/lib/runtime-capabilities";
import type { Catalog } from "@/lib/site-catalog";
import { siteConfig } from "@/lib/site-config";

export type PageCopy = { t: Catalog; base: string };
const link = "inline-flex min-h-11 items-center text-rust underline underline-offset-4 hover:text-ink";

export function Contact({ t }: PageCopy) {
  return (
    <>
      <section className="grid gap-8 rounded-3xl bg-ink p-7 text-white md:grid-cols-2 md:p-12">
        <Heading size="lg" className="text-white">{t.c11}</Heading>
        <div className="flex flex-col items-start gap-4">
          <a className="text-lg underline underline-offset-4" href={`mailto:${siteConfig.email}`} data-analytics-event="cta_click" data-analytics-target="contact:email">
            {t.c12} · {siteConfig.email}
          </a>
          <WhatsAppLink className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-ink" analyticsTarget="contact:whatsapp">{t.c13}</WhatsAppLink>
        </div>
      </section>
      <div className="grid gap-10 md:grid-cols-2">
        {[[t.c14, t.c15, t.c16, t.c17, t.c18], [t.c3, t.c5, t.c7, t.c9]].map(([heading, ...steps]) => (
          <section key={heading}>
            <h2 className="mb-5 text-sm font-semibold tracking-widest">{heading}</h2>
            <ul className="divide-y divide-border border-t border-border">{steps.map(text => <li key={text} className="py-4">{text}</li>)}</ul>
          </section>
        ))}
      </div>
    </>
  );
}

export function About({ t, base }: PageCopy) {
  const history = [
    [t.a30, t.a31, t.a32, t.a33, t.a34, t.a35],
    [t.a36, t.a37, t.a38, t.a39],
    [t.a40, t.a41, t.a42, t.a43, t.a44],
    [t.a45, t.a46]
  ];
  const slides = new Map([[t.a41, "/cursos/crimen-poder-y-estado/"], [t.a44, "/cv#docencia"], [t.a46, "/unodc/"]]);
  return (
    <>
      <section className="grid gap-6 border-t border-border pt-8 md:grid-cols-2">
        <Heading size="lg">{t.a4}</Heading>
        <div className="space-y-4 leading-7"><p>{t.a5}</p><p>{t.a6}</p></div>
      </section>
      <section>
        <Heading size="lg">{t.a8}</Heading>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {[[t.a10, t.a11], [t.a13, t.a14], [t.a16, t.a17], [t.a19, t.a20]].map(([title, text]) => (
            <article className="border-t border-rust pt-5" key={title}>
              <h3 className="text-xl font-medium tracking-tight">{title}</h3>
              <p className="mt-2 leading-7 text-muted">{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="grid items-start gap-8 md:grid-cols-[1fr_2fr]">
        <Image src={noamProfile.photo} alt={t.a23} width={360} height={450} className="w-full max-w-sm rounded-2xl" />
        <div className="space-y-4 leading-7">
          <Heading size="lg">{t.a23}</Heading>
          <p className="text-sm text-muted">{t.a24}</p>
          <p>{t.a25}</p><p>{t.a26}</p><p>{t.a27}</p>
          <div className="flex flex-wrap gap-x-6">
            <NextLink className={link} href="/cv" hrefLang="es">{t.a28} (ES)</NextLink>
            <a className={link} href={noamProfile.cvPdf} hrefLang="es">{t.a29} (ES)</a>
          </div>
        </div>
      </section>
      <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
        {history.map(([title, ...items]) => (
          <section key={title} className="bg-white p-6">
            <h2 className="mb-4 text-sm font-semibold tracking-wider">{title}</h2>
            <ul className="divide-y divide-border text-sm leading-6">
              {items.map(text => <li key={text} className="py-3">{slides.has(text)
                ? <NextLink href={slides.get(text)!} hrefLang="es" title={t.n38} className={link}>{text}</NextLink>
                : text}</li>)}
            </ul>
          </section>
        ))}
      </div>
      <section>
        <h2 className="mb-4 text-sm font-semibold tracking-widest">{t.a47}</h2>
        <ul className="divide-y divide-border">{[t.a48,t.a49,t.a50,t.a51,t.a52].map(text => <li key={text} className="py-4 text-xl">{text}</li>)}</ul>
      </section>
      <NextLink className="block rounded-3xl bg-rust p-8 text-3xl text-white md:p-12" href={base + "/contact"}>{t.a53}</NextLink>
    </>
  );
}

export function Privacy({ t }: PageCopy) {
  const policies = [
    [t.v8, t.v9], [t.v11, t.v12], [t.v14, t.v15], [t.v17, t.v18],
    [t.v20, t.v21], [t.v23, t.v24], [t.v26, t.v27], [t.v29, t.v30],
    [t.v32, t.v33, t.v34, runtimeCapabilities.analytics ? t.b21 : t.v35, t.v36]
  ];
  return (
    <>
      <section>
        <Heading size="lg">{t.v3}</Heading>
        <p className="mt-3">{siteConfig.legalName} · <a className={link} href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></p>
      </section>
      <section>
        <Heading size="lg">{t.v5}</Heading>
        <p className="my-6 max-w-3xl leading-7 text-muted">{t.v6}</p>
        {policies.map(([title, ...lines]) => (
          <article id={title === t.v32 ? "cookies" : undefined} className="grid scroll-mt-24 gap-4 border-t border-border py-8 md:grid-cols-[1fr_2fr]" key={title}>
            <h3 className="text-2xl font-medium tracking-tight">{title}</h3>
            <div className="space-y-4 leading-7">{lines.map(text => <p key={text}>{text}</p>)}</div>
          </article>
        ))}
      </section>
      <section className="rounded-3xl bg-panel p-7 md:p-12">
        <Heading size="lg">{t.v38}</Heading>
        <p className="my-4 max-w-3xl leading-7">{t.v39}</p>
        <div className="flex flex-wrap gap-x-6">
          <a className={link} href="https://www.gob.pe/institucion/congreso-de-la-republica/normas-legales/243470-29733" hrefLang="es">{t.v40} (ES)</a>
          <a className={link} href="https://www.gob.pe/institucion/anpd/normas-legales/6554453-n-016-2024-jus" hrefLang="es">{t.v41} (ES)</a>
        </div>
      </section>
    </>
  );
}
