import registry from "../content/languages.json" with { type: "json" };

// Availability is about live pages, not the approval of a translation draft.
export const siteLanguages = registry.filter(language => language.disponible);
export const homeAlternates = Object.fromEntries(siteLanguages.map(({ idioma, ruta }) => [idioma, ruta]));

export function siteLanguage(path: string) {
  const [pathname] = path.split(/[?#]/, 1);
  return siteLanguages.find(({ ruta }) =>
    ruta !== "/" && (pathname === ruta || pathname.startsWith(ruta + "/"))
  ) ?? siteLanguages.find(({ ruta }) => ruta === "/")!;
}
