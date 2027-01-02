import { briefEditions } from "@/lib/brief";
import { getAllContent } from "@/lib/content";
import { limaDay, selectHighlights, type Highlight } from "@/lib/home-highlights";
import { HighlightCard } from "./highlight-card";

// For a release outside the library, add its public date (YYYY-MM-DD).
// Set updated only for a substantive revision. Undated entries are recommendations.
const selections: (Omit<Highlight, "title" | "description" | "action"> & {
  es: [string, string, string];
  en: [string, string, string];
})[] = [
  {
    href: "/analisis/apoyo-deportista", art: "track",
    es: ["¿Cómo se distribuye el apoyo a los deportistas?", "Compara los montos que reportó el IPD por modalidad, federación y lugar de nacimiento.", "Ver el análisis"],
    en: ["How is support for athletes distributed?", "Compare reported support amounts by program, sports federation and place of birth.", "View analysis"]
  },
  {
    href: "/dataperu/inversiones", art: "investment",
    es: ["¿Cuánto gastaron los municipios en sus proyectos?", "Compara el presupuesto y el gasto de 2025 en hasta cinco proyectos por municipalidad.", "Ver proyectos"],
    en: ["How much did municipalities spend on projects?", "Compare budgets and spending for up to five projects per municipality in 2025.", "View projects"]
  },
  {
    href: "/analisis/planes-territoriales", art: "territory",
    es: ["Planes territoriales en 196 provincias", "Revisa por departamento el estado reportado de los planes de acondicionamiento territorial.", "Explorar los planes"],
    en: ["Land use plans in 196 provinces", "Explore the reported status of provincial land use plans by department.", "Explore the plans"]
  },
  {
    href: "/dataperu/municipios", art: "municipality",
    es: ["¿Cuánto del presupuesto ejecutó tu municipalidad?", "Busca tu distrito y revisa el presupuesto y el porcentaje de ejecución de 2025.", "Buscar mi distrito"],
    en: ["How much of its budget did your municipality spend?", "Find your district’s 2025 budget and see what share it spent.", "Find a district"]
  }
];

export async function HomeHighlights({ english = false }: { english?: boolean }) {
  const today = limaDay();
  const collections = await Promise.all([
    getAllContent("insights"), getAllContent("indicators"), getAllContent("toolkits"), getAllContent("cases")
  ]);
  const publications = [
    ...collections.flat(),
    ...briefEditions.map(edition => ({ ...edition, url: `/brief/${edition.slug}` }))
  ];
  const items = selectHighlights([
    ...selections.map(({ es, en, ...item }) => {
      const [title, description, action] = english ? en : es;
      return { ...item, title, description, action };
    }),
    ...publications.filter(item => item.date && item.title && item.description).map(({ title, description, url, date }) => ({
      title, description, href: url, date, originalSpanish: true, art: "publication" as const
    }))
  ], today);
  if (!items.length) return null;
  return <HighlightCard items={items} english={english} buildDay={today} />;
}
