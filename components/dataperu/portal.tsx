"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import type { DepartmentSummary } from "@/lib/dataperu-departments";
import { Container } from "@/components/ui";
import { AtlasPreview, type Place } from "./atlas-preview";
import { Search } from "lucide-react";
import NextLink from "next/link";
import { directory } from "@/lib/dataperu-directory";
import { securityTopics } from "@/lib/seguridad-topics";
import { sports } from "@/lib/dataperu-directory";
import { Peru, simple } from "./peru";

export function Portal({
  departments,
  reference,
  children,
  count
}: {
  departments: Place[];
  reference: DepartmentSummary;
  children: ReactNode;
  count: number;
}) {
  const [region, setRegion] = useState(departments.find((d) => d.code === "08") ?? departments[0]);
  const [draft, setDraft] = useState("");
  const [query, setQuery] = useState("");
  const [towns, setTowns] = useState<string[][]>();
  const [error, setError] = useState(false);
  const words = simple(query).split(/\s+/);
  const matches = (s: string) => words.every((word) => simple(s).includes(word));
  const pages = [
    ...departments.map((d) => ["/dataperu/departamentos/" + d.code, d.name, "departamento " + d.code]),
    ...directory
  ];
  const hits = query
    ? [
        ...pages
          .filter(([, title, desc]) => matches(title + " " + desc))
          .sort((a, b) => +matches(b[1]) - +matches(a[1])),
        ...(towns || [])
          .filter((row) => matches(row.join(" ")))
          .map(([id, d, p, r]) => ["/dataperu/municipios/" + id, [d, p, r].join(" · ")])
      ]
    : [];
  const [limit, setLimit] = useState(8);
  async function search() {
    setQuery(draft.trim());
    setLimit(8);
    if (!towns && draft.trim()) {
      setError(false);
      try {
        const res = await fetch("/dataperu/localidades.json");
        if (!res.ok) throw Error();
        setTowns(await res.json());
      } catch {
        setError(true);
      }
    }
  }
  return (
    <>
      <section className="relative isolate bg-ink text-white">
        <Image
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
          src="/images/editorial/hero-sierra-ciudad-territorio.jpg"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(7,28,29,.94),rgba(10,35,37,.68)_55%,rgba(10,27,29,.47))]" />
        <Container>
          <div className="relative grid items-center gap-8 py-12 md:grid-cols-[1.35fr_1fr] md:py-16">
            <div className="min-w-0">
              <h1 className="text-[clamp(3.75rem,9vw,7.75rem)] font-medium leading-none tracking-[-0.075em]">
                DataPerú
              </h1>
              <p className="mb-7 mt-4 text-lg text-white/90 md:text-xl">
                Datos y análisis por tema y territorio
              </p>
              <form
                role="search"
                onSubmit={(e) => {
                  e.preventDefault();
                  void search();
                }}
                className="flex max-w-xl items-center gap-2 rounded-xl bg-white p-1.5 pl-3 text-ink focus-within:ring-2 focus-within:ring-orange-300"
              >
                <Search aria-hidden size={18} className="hidden shrink-0 text-muted sm:block" />
                <input
                  type="search"
                  aria-label="Buscar un tema o lugar"
                  placeholder="Tema, departamento o distrito"
                  className="min-w-0 flex-1 bg-transparent text-base focus-visible:!outline-none"
                  value={draft}
                  onChange={(e) => {
                    setDraft(e.target.value);
                    setQuery("");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setQuery("");
                  }}
                />
                <button
                  type="submit"
                  className="rounded-lg bg-[#ac4325] px-4 py-3 text-sm font-medium text-white hover:bg-[#863b28]"
                >
                  Buscar
                </button>
              </form>
              {query ? (
                <div className="mt-3 max-h-72 max-w-xl overflow-auto rounded-xl bg-white px-5 pb-3 text-ink">
                  <div className="sticky top-0 flex justify-between gap-3 bg-white py-3 text-sm">
                    <p role="status">
                      {error
                        ? "No se pudieron cargar los distritos."
                        : !towns
                          ? "Buscando…"
                          : hits.length
                            ? hits.length + " resultados"
                            : "Sin resultados. Prueba con otro tema o lugar."}
                    </p>
                    <button
                      onClick={() => {
                        setQuery("");
                        setDraft("");
                      }}
                      className="underline"
                    >
                      Cerrar
                    </button>
                  </div>
                  {hits.slice(0, limit).map(([href, title]) => (
                    <NextLink
                      key={href}
                      href={href}
                      prefetch={false}
                      className="block border-t border-border py-3 hover:text-rust"
                    >
                      {title}
                    </NextLink>
                  ))}
                  {hits.length > limit && (
                    <button className="py-3 text-rust underline" onClick={() => setLimit(limit + 20)}>
                      Más resultados
                    </button>
                  )}
                </div>
              ) : (
                <nav className="mt-9 grid max-w-lg grid-cols-2 gap-6" aria-label="Explorar DataPerú">
                  {[
                    ["seguridad", "Seguridad", securityTopics.length + " temas"],
                    ["deporte", "Deporte", sports.length + " temas"],
                    ["#atlas", "Atlas departamental", departments.length + " perfiles"],
                    ["municipios", "Municipios", count.toLocaleString("es-PE") + " perfiles"]
                  ].map(([slug, title, detail], i) => (
                    <NextLink
                      key={slug}
                      href={slug.startsWith("#") ? slug : "/dataperu/" + slug}
                      prefetch={false}
                      className="group border-l-2 pl-3"
                      style={{ borderColor: ["#f59c64", "#a9d7bd", "#f7cf78", "#86c1d9"][i] }}
                    >
                      <span className="block text-base font-medium tracking-tight group-hover:underline sm:text-xl">
                        {title}
                      </span>
                      <span className="text-sm text-white/75">{detail}</span>
                    </NextLink>
                  ))}
                </nav>
              )}
            </div>
            <div className="mx-auto w-full max-w-[270px] md:max-w-[360px]">
              <Peru
                selected={region.name}
                caption={(name) => departments.find((d) => simple(d.name) === simple(name))?.name ?? name}
                choose={(name) => setRegion(departments.find((d) => simple(d.name) === simple(name)) ?? region)}
              />
              <div className="mx-auto flex items-center justify-center gap-3 text-sm">
                <select
                  aria-label="Departamento"
                  className="min-w-0 rounded-lg border border-white/50 bg-[#16302a] p-2 text-base text-white"
                  value={region.code}
                  onChange={(e) => setRegion(departments.find((d) => d.code === e.target.value)!)}
                >
                  {departments.map((d) => (
                    <option key={d.code} value={d.code}>
                      {d.name}
                    </option>
                  ))}
                </select>
                <NextLink
                  className="py-2 underline underline-offset-4"
                  prefetch={false}
                  href={"/dataperu/departamentos/" + region.code}
                >
                  Ver perfil
                </NextLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
      <Container>
        {children}
        <AtlasPreview departments={departments} reference={reference} region={region} choose={setRegion} />
      </Container>
    </>
  );
}
