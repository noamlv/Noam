import { readFileSync, writeFileSync } from "node:fs";
import registry from "../content/languages.json" with { type: "json" };
import sections from "../content/i18n/secciones.json" with { type: "json" };
import constants from "../content/i18n/constantes.json" with { type: "json" };

// Keep page copy out of the shared browser bundle. Run again after a Studio update.
const file = name => new URL("../content/i18n/" + name + ".json", import.meta.url);
const keys = [...sections.nav, ...sections.cookies];
const labels = Object.fromEntries(registry.filter(entry => entry.disponible).map(({ id }) => {
  const texts = JSON.parse(readFileSync(file(id), "utf8"));
  return [id, Object.fromEntries(keys.map(key => [key, texts[key] ?? constants[key]]))];
}));
const json = JSON.stringify(labels, null, 2) + "\n";
if (process.argv.includes("--check")) {
  if (readFileSync(file("interface"), "utf8") !== json) throw new Error("Run node scripts/site-interface.mjs");
} else {
  writeFileSync(file("interface"), json);
}
