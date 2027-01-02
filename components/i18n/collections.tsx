import NextLink from "next/link";
import { Button, Heading } from "@/components/ui";
import type { PageCopy } from "./institution";

type Resource = [href: string, title: string, description?: string, note?: string];

function Collection({ title, intro, items, action }: {
  title: string; intro?: string; items: Resource[]; action: string;
}) {
  return (
    <section>
      <Heading size="lg">{title}</Heading>
      {intro && <p className="mt-4 max-w-3xl leading-7 text-muted">{intro}</p>}
      <div className="mt-7 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([href, label, description, note]) => (
          <NextLink key={href} href={href} hrefLang="es" prefetch={false}
            className="group flex flex-col items-start gap-3 border-t border-border pt-5 hover:border-rust">
            <h3 className="text-xl font-medium leading-snug tracking-tight group-hover:text-rust">{label}</h3>
            {description && <p className="text-[15px] leading-6 text-muted">{description}</p>}
            {note && <p className="text-sm">{note}</p>}
            <span className="mt-auto py-2 text-sm font-medium underline decoration-border underline-offset-4 group-hover:decoration-rust">{action} (ES)</span>
          </NextLink>
        ))}
      </div>
    </section>
  );
}

export function Products({ t }: PageCopy) {
  return (
    <>
      <Collection title={t.p3} intro={t.p4} action={t.p9} items={[
        ["/analisis/residuos-municipales", t.p7, t.p8],
        ["/analisis/planes-territoriales", t.p12, t.p13],
        ["/analisis/registro-discapacidad", t.p17, t.p18],
        ["/analisis/apoyo-deportista", t.p22, t.p23],
        ["/dataperu/radar", t.p27, t.p28],
        ["/dataperu/inversiones", t.p33, t.p34],
        ["/dataperu/mapa", t.p38, t.p39],
        ["/dataperu", t.p44, t.p45],
        ["/products/visor-riesgo-georreferenciado", t.p50, t.p51, t.p49]
      ]} />
      <Collection title={t.p54} intro={t.p55} action={t.p9} items={[
        ["/products/ai-governance-lab", t.p58, t.p59]
      ]} />
      <Collection title={t.p62} intro={t.p63} action={t.p9} items={[
        ["/analisis/conteo-presidencial-2026", t.p66, t.p67],
        ["/electoral/planometro-2026", t.p71, t.p72],
        ["/electoral/barometro-enero-2026", t.p77, t.p78]
      ]} />
    </>
  );
}

export function Services({ t, base }: PageCopy) {
  const contact = base + "/contact";
  const lines = [
    { slug: "estudios-diagnosticos-evaluacion", title: t.h74, summary: t.s54, duration: t.s51,
      findings: [t.s56, t.s57, t.s58], deliverables: [t.s60, t.s61, t.s62], action: t.s63 },
    { slug: "observatorios-sistemas-decision", title: t.h76, summary: t.s69, duration: t.s66,
      findings: [t.s71, t.s72, t.s73], deliverables: [t.s75, t.s76, t.s77], action: t.h14 },
    { slug: "ia-transformacion-gestion", title: t.h78, summary: t.s84, duration: t.s51,
      findings: [t.s86, t.s87, t.s88], deliverables: [t.s90, t.s91, t.s92], action: t.s93 }
  ];
  return (
    <>
      <div className="flex flex-wrap gap-5">
        <Button href={contact}>{t.h3}</Button>
        <Button href="/contratar-analisis-datos" variant="ghost">{t.s4} (ES)</Button>
      </div>
      <Collection title={t.s6} intro={t.s7} action={t.s64} items={[
        ["/diagnostico-territorial", t.s8, t.s9],
        ["/linea-base-evaluacion-impacto", t.s10, t.s11],
        ["/encuestas-estudios-opinion", t.s12, t.s13],
        ["/observatorios-dashboards-visores", t.s14, t.s15],
        ["/ia-automatizacion-gobiernos-empresas", t.s16, t.s17],
        ["/estudios-mercado-inteligencia-territorial", t.s18, t.s19]
      ]} />
      <Collection title={t.s20} intro={t.s21} action={t.s64} items={[
        ["/analisis-datos-agua-saneamiento", t.s22, t.s23],
        ["/analisis-datos-movilidad-transporte", t.s24, t.s25],
        ["/analisis-catastro-desarrollo-urbano-territorial", t.s26, t.s27],
        ["/analisis-datos-politicas-sociales", t.s28, t.s29],
        ["/analisis-datos-salud-territorial", t.s30, t.s31],
        ["/analisis-datos-educacion-territorial", t.s32, t.s33],
        ["/analisis-inversion-publica-proyectos", t.s34, t.s35],
        ["/analisis-contrataciones-publicas-proveedores", t.s36, t.s37],
        ["/analisis-datos-seguridad-ciudadana", t.s38, t.s39],
        ["/analisis-datos-residuos-limpieza-publica", t.s40, t.s41],
        ["/analisis-datos-gestion-riesgo-desastres", t.s42, t.s43],
        ["/analisis-datos-desarrollo-economico-local", t.s44, t.s45],
        ["/analisis-datos-gestion-ambiental", t.s46, t.s47]
      ]} />
      <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-panel p-8">
        <p className="text-xl">{t.s48}</p><Button href={contact}>{t.s49}</Button>
      </div>
      {lines.map(line => (
        <section key={line.slug} className="grid gap-7 border-t border-rust pt-8 md:grid-cols-2">
          <div>
            <Heading size="lg">{line.title}</Heading>
            <p className="mt-5 leading-7">{line.summary}</p>
            <p className="mt-5 text-sm text-muted">{line.duration}</p>
          </div>
          <div className="space-y-6">
            {[[t.s55, ...line.findings], [t.s59, ...line.deliverables]].map(([label, ...items]) => (
              <div key={label}>
                <h3 className="mb-2 text-sm font-semibold tracking-wider">{label}</h3>
                <ul className="space-y-1 leading-7 text-muted">{items.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
            <div className="flex flex-wrap gap-5">
              <Button href={contact}>{line.action}</Button>
              <Button href={"/services/" + line.slug} variant="ghost">{t.s64} (ES)</Button>
            </div>
          </div>
        </section>
      ))}
      <Collection title={t.s95} action={t.p9} items={[
        ["/solutions/diagnostico-agenda-territorial", t.s99, t.s100, t.s102],
        ["/solutions/observatorio-gestion-inversiones", t.s105, t.s106, t.s108],
        ["/solutions/inteligencia-territorial-inversion", t.s111, t.s112, t.s114],
        ["/solutions/monitoreo-entorno-impacto", t.s117, t.s118, t.s108]
      ]} />
      <section>
        <Heading size="lg">{t.s121}</Heading>
        <ol className="mt-8 grid gap-6 md:grid-cols-2">
          {[[t.s123, t.s124], [t.s126, t.s127], [t.s129, t.s130], [t.s132, t.s133]].map(([title, text]) => (
            <li className="border-t border-border pt-4" key={title}>
              <h3 className="text-xl font-medium">{title}</h3>
              <p className="mt-3 leading-7 text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <div className="rounded-3xl bg-rust p-8 text-white md:p-12">
        <Heading size="lg" className="text-white">{t.s134}</Heading>
        <div className="mt-6 flex flex-wrap gap-5">
          <Button href={contact} variant="secondary">{t.h3}</Button>
          <Button href="/diagnostico" className="!text-white" variant="ghost">{t.h81} (ES)</Button>
        </div>
      </div>
    </>
  );
}

export function Evidence({ t, base }: PageCopy) {
  return (
    <>
      <form action="/buscar" method="get" role="search" className="flex flex-wrap items-center gap-3">
        <input type="hidden" name="type" value="evidence" />
        <label className="grid w-full gap-2">{t.e4} ({t.n38})
          <input name="q" type="search" className="min-h-12 min-w-0 rounded-lg border border-border bg-panel px-4" />
        </label>
        <Button type="submit">{t.e5}</Button>
        <Button href="/buscar?type=evidence" variant="ghost">{t.e9} (ES)</Button>
      </form>
      <Collection title={t.n5} action={t.e14} items={[
        ["/topics/gobierno", t.e12, t.e13, t.e11],
        ["/topics/inversion", t.e17, t.e18, t.e16],
        ["/topics/ia", t.e22, t.e23, t.e21]
      ]} />
      <Collection title={t.e25} action={t.e33} items={[
        ["/dataperu/panorama-municipal-2025", t.e27, t.e28],
        ["/cases/jne-erm-2026", t.h50], ["/cases/cusco-seguridad-regional", t.e38],
        ["/toolkits/tdr-analisis-catastro-desarrollo-urbano", t.e44],
        ["/toolkits/tdr-analisis-contrataciones-publicas", t.e50],
        ["/toolkits/tdr-analisis-educacion-territorial", t.e56],
        ["/toolkits/tdr-analisis-inversion-publica", t.e62],
        ["/toolkits/tdr-analisis-agua-saneamiento", t.e68]
      ]} />
      <Collection title={t.e70} action={t.e76} items={[
        ["/insights", t.e74, t.e75], ["/indicators", t.e78, t.e79],
        ["/toolkits", t.e82, t.e83], ["/cases", t.e86, t.e87],
        ["/resources", t.e71], ["/insights/rss.xml", t.e72]
      ]} />
      <section className="grid gap-6 md:grid-cols-2">
        <Heading size="lg">{t.e89}</Heading>
        <ul className="divide-y divide-border">{[t.e91,t.e93,t.e95,t.e97].map(text => <li key={text} className="py-4">{text}</li>)}</ul>
      </section>
      <section className="space-y-5 rounded-3xl bg-panel p-8 md:p-12">
        <Heading size="lg">{t.e98}</Heading>
        <p>{t.e99}</p>
        <NextLink href="/brief/municipios-distintos-decisiones-distintas" hrefLang="es" className="block border-t border-border pt-5 font-semibold underline underline-offset-4">{t.e102} (ES)</NextLink>
        <p>{t.e103}</p>
        <div className="flex flex-wrap gap-4">
          <Button href="/newsletter">{t.n29} (ES)</Button><Button href="/brief" variant="ghost">{t.e107} (ES)</Button>
          <Button href={base + "/privacy"} variant="ghost">{t.n25}</Button>
        </div>
      </section>
      <section>
        <Heading size="lg">{t.e109}</Heading>
        <div className="mt-6 flex flex-wrap gap-5">
          <Button href={base + "/contact"}>{t.s63}</Button>
          <Button href="/muestras" variant="ghost">{t.e110} (ES)</Button>
        </div>
      </section>
    </>
  );
}
