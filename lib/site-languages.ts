import registry from "../content/languages.json" with { type: "json" };

export const siteLanguages = registry.filter(language => language.disponible);
export type SiteLanguage = (typeof siteLanguages)[number];
export const translatedSections = ["services", "about", "products", "contact", "evidence", "privacy"] as const;
export const otherLanguages = siteLanguages.filter(language => language.ruta !== "/");

export function siteLanguage(path: string) {
  const [pathname] = path.split(/[?#]/, 1);
  return siteLanguages.find(({ ruta }) =>
    ruta !== "/" && (pathname === ruta || pathname.startsWith(ruta + "/"))
  ) ?? siteLanguages.find(({ ruta }) => ruta === "/")!;
}

export function sectionOf(path: string) {
  const base = siteLanguage(path).ruta;
  const slug = path.split(/[?#]/, 1)[0].slice(base === "/" ? 1 : base.length + 1).replace(/\/$/, "");
  return slug === "" ? "" : translatedSections.find(section => section === slug);
}

export function translatedPath(path: string, language: SiteLanguage) {
  const section = sectionOf(path);
  if (section === undefined) return path;
  const suffix = path.match(/[?#].*$/)?.[0] ?? "";
  return (section ? (language.ruta === "/" ? "" : language.ruta) + "/" + section : language.ruta) + suffix;
}

export function alternatesFor(path: string) {
  if (sectionOf(path) === undefined) return undefined;
  return Object.fromEntries(siteLanguages.map(language => [language.idioma, translatedPath(path, language)]));
}

export const homeAlternates = alternatesFor("/")!;
