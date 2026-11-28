import Image from "next/image";
import { ArrowUpRight, Presentation, Map as MapIcon } from "lucide-react";
import { RenderMdx } from "@/components/mdx/render-mdx";
import { Container } from "@/components/ui";
import type { ContentItem } from "@/types/content";
import styles from "./cusco-project.module.css";

export function CuscoProject({ item, body }: { item: ContentItem; body: string }) {
  return (
    <article>
      <header className="bg-ink py-12 text-white md:py-16">
        <Container>
          <div className="grid gap-7 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
            <h1 className="max-w-[19ch] text-4xl font-medium leading-[1.04] tracking-[-0.045em] md:text-6xl">{item.title}</h1>
            <div>
              <p className="max-w-lg leading-7 text-white/85">{item.description}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                {item.resources?.map(({ href, label }, index) => {
                  const Icon = index === 0 ? Presentation : MapIcon;
                  return <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-2.5 text-sm font-medium first:bg-white first:text-ink hover:border-white focus-visible:outline-offset-4">
                    <Icon size={16} aria-hidden />{label}<ArrowUpRight size={14} aria-hidden /><span className="sr-only"> (otra pestaña)</span>
                  </a>;
                })}
              </div>
            </div>
          </div>
        </Container>
      </header>
      <Container>
        <section aria-labelledby="componentes" className={styles.spread}>
          <div className={styles.opener}>
            <h2 id="componentes">Cuatro componentes de trabajo</h2>
          </div>
          <div className={styles.components}><RenderMdx source={body} /></div>
        </section>
        <footer className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border py-6">
          <Image src="/proyectos/cusco-seguridad-regional/canada-dialogos.png" alt="Canadá" width={119} height={42} className="bg-white" unoptimized />
          <p className="text-sm text-muted">Con el apoyo de la Embajada de Canadá para los diálogos técnicos.</p>
        </footer>
      </Container>
    </article>
  );
}
