import labels from "@/content/i18n/interface.json";
import { sectionOf, translatedPath, type SiteLanguage } from "@/lib/site-languages";
import { siteConfig } from "@/lib/site-config";

const extra = {
  es: ["Agregar a favoritos en Google", "Se abre en otra pestaña", "Tu búsqueda", "Buscando…", "No pudimos cargar la búsqueda.", "Perú"],
  en: ["Add to favorites on Google", "Opens in a new tab", "Your search", "Searching…", "Search is unavailable.", "Peru"],
  qu: ["Googlepi akllasqaykikunaman yapay", "Musuq ñiqipi kichakun", "Maskhasqayki", "Maskhachkan…", "Mana maskhayta atikunchu.", "Perú"],
  fr: ["Ajouter aux favoris sur Google", "Ouvre un nouvel onglet", "Votre recherche", "Recherche…", "Recherche indisponible.", "Pérou"],
  "zh-Hans": ["在 Google 中添加为偏好来源", "在新标签页中打开", "您的搜索", "搜索中…", "暂时无法搜索。", "秘鲁"],
  ko: ["Google에서 선호하는 출처로 추가", "새 탭에서 열림", "검색어", "검색 중…", "검색을 이용할 수 없습니다.", "페루"]
};

export function siteInterface(language: SiteLanguage) {
  const id = language.id as keyof typeof labels;
  const t = labels[id];
  const [favorites, newTab, query, loading, failed, peru] = extra[id];
  const names: Record<string, string> = {
    "/services": t.n1, "/sectors": t.n2, "/dataperu": t.h4, "/electoral": t.p62,
    "/evidence": t.n5, "/cursos": t.n6, "/about": t.n7
  };
  function link(path: string, label: string) {
    const href = translatedPath(path, language);
    const spanish = id !== "es" && sectionOf(href) === undefined;
    return { href, label, hrefLang: spanish ? "es" : language.idioma, title: spanish ? t.n38 : undefined };
  }
  const nav = siteConfig.nav.filter(item => item.href !== "/").map(item => ({
    ...link(item.href, names[item.href] ?? item.label), original: item.href, anchor: item.hrefEn
  }));
  return { t, favorites, newTab, query, loading, failed, peru, link, nav };
}
