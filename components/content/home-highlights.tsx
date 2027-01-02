import { siteCatalog } from "@/lib/site-catalog";
import { briefEditions } from "@/lib/brief";
import { getAllContent } from "@/lib/content";
import { limaDay, selectHighlights, type Highlight } from "@/lib/home-highlights";
import { HighlightCard } from "./highlight-card";

// For a release outside the library, add its public date (YYYY-MM-DD).
// Set updated only for a substantive revision. Undated entries are recommendations.
const selections: (Omit<Highlight, "title" | "description" | "action" | "art"> & {
  art: Exclude<Highlight["art"], "publication">;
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

const controls = {
  es: ["Novedades", "Novedad anterior", "Novedad siguiente", "Ocultar novedades", "Ver novedades", "Para explorar", "Del archivo", "Actualización", "Nueva publicación", "Leer más"],
  en: ["What’s new", "Previous highlight", "Next highlight", "Hide highlights", "Show highlights", "Explore", "From the archive", "Updated", "New publication", "Read"],
  qu: ["Musuqkuna", "Ñawpaq", "Qatiq", "Musuqkunata pakay", "Musuqkunata qhaway", "Qhawarinaykipaq", "Waqaychasqa", "Musuqyachisqa", "Musuq qillqa", "Ñawinchay"],
  fr: ["Nouveautés", "Précédent", "Suivant", "Masquer les nouveautés", "Afficher les nouveautés", "À découvrir", "Archives", "Mise à jour", "Nouvelle publication", "Lire"],
  ko: ["새 소식", "이전 소식", "다음 소식", "소식 숨기기", "소식 보기", "둘러보기", "지난 자료", "업데이트", "새 자료", "읽기"],
  "zh-Hans": ["最新动态", "上一条", "下一条", "收起动态", "展开动态", "推荐阅读", "往期内容", "内容更新", "最新发布", "阅读"]
};

export async function HomeHighlights({ locale = "es" }: { locale?: string }) {
  const t = siteCatalog(locale);
  const [heading, previous, next, hide, show, explore, archive, updated, recent, read] = controls[locale as keyof typeof controls];
  const labels = { heading, previous, next, hide, show, explore, archive, updated, recent, read, spanish: t.n38 };
  const byArt = {
    track: [t.p22, t.p23], investment: [t.h9, t.h10], municipality: [t.h7, t.h8], territory: [t.p12, t.p13]
  };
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
      const [title, description, action] = locale === "es" ? es : locale === "en" ? en
        : [...byArt[item.art], t.p9];
      return { ...item, title, description, action };
    }),
    ...publications.filter(item => item.date && item.title && item.description).map(({ title, description, url, date }) => ({
      title, description, href: url, date, originalSpanish: true, art: "publication" as const
    }))
  ], today);
  if (!items.length) return null;
  return <HighlightCard items={items} locale={locale} labels={labels} buildDay={today} />;
}
