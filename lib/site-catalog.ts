import "server-only";
import spanish from "@/content/i18n/es.json";
import constants from "@/content/i18n/constantes.json";

// Only reviewed sources belong here. The existing /en page has its own copy.
// Do not use a dynamic path that would bundle the pending dictionaries.
const approved = { es: spanish };

export function siteCatalog(language: keyof typeof approved) {
  return { ...constants, ...approved[language] };
}
