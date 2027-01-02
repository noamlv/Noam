import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import registry from "../content/languages.json" with { type: "json" };
import sections from "../content/i18n/secciones.json" with { type: "json" };
import { homeAlternates, siteLanguage } from "../lib/site-languages.ts";

const catalogPath = (id: string) => new URL(`../content/i18n/${id}.json`, import.meta.url);
function catalog(id: string): Record<string, string> {
  return JSON.parse(readFileSync(catalogPath(id), "utf8"));
}

const spanish = catalog("es");
const constants = catalog("constantes");
const keys = Object.keys(spanish).sort();
assert.equal(keys.length, 431);
assert.equal(Object.keys(constants).length, 40);
assert.deepEqual([...new Set(Object.values(sections).flat())].sort(), [...keys, ...Object.keys(constants)].sort());
const placeholders = (text: string) => (text.match(/\{[^}]+\}/g) ?? []).sort();
// The public checkout has only Spanish. A local review must validate the full set.
const hasDrafts = registry.some(({ id }) => id !== "es" && existsSync(catalogPath(id)));
const catalogs = registry.filter(({ id }) => id === "es" || hasDrafts);
for (const { id } of catalogs) {
  const texts = catalog(id);
  assert.deepEqual(Object.keys(texts).sort(), keys, id);
  for (const key of keys) {
    assert.ok(texts[key].trim(), `${id}:${key}`);
    assert.deepEqual(placeholders(texts[key]), placeholders(spanish[key]), `${id}:${key}`);
  }
  assert.match(texts.b15, /noam_consent/);
  assert.match(texts.b18, /noam_territory/);
}

const quechua = registry.find(({ id }) => id === "qu");
assert.equal(quechua?.variedad, "Collao");
assert.equal(quechua?.etiqueta, "Quechua");
assert.deepEqual(homeAlternates, { es: "/", en: "/en" });
assert.equal(siteLanguage("/en#about").id, "en");
assert.equal(siteLanguage("/en/").id, "en");
assert.equal(siteLanguage("/encuestas").id, "es");
assert.equal(siteLanguage("/qu").id, "es");
console.log(`Idiomas: ${catalogs.length} catálogo(s), 9 secciones, 2 portadas disponibles.`);
