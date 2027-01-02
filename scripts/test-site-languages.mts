import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import registry from "../content/languages.json" with { type: "json" };
import sections from "../content/i18n/secciones.json" with { type: "json" };
import { homeAlternates, siteLanguage, sectionOf, translatedPath, alternatesFor, translatedSections } from "../lib/site-languages.ts";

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
const catalogs = registry.filter(item => item.disponible);
const ui = JSON.parse(readFileSync(catalogPath("interface"), "utf8"));
for (const language of catalogs) {
  const { id } = language;
  const texts = catalog(id);
  assert.deepEqual(Object.keys(texts).sort(), keys, id);
  for (const key of keys) {
    assert.ok(texts[key].trim(), `${id}:${key}`);
    assert.deepEqual(placeholders(texts[key]), placeholders(spanish[key]), `${id}:${key}`);
  }
  for (const key of [...sections.nav, ...sections.cookies]) {
    assert.equal(ui[id][key], texts[key] ?? constants[key], "Regenerate with node scripts/site-interface.mjs: " + id + ":" + key);
  }
  for (const section of translatedSections) {
    const path = translatedPath("/" + section, language);
    assert.equal(sectionOf(path), section);
    assert.equal(alternatesFor(path)?.[language.idioma], path);
    assert.equal(Object.keys(alternatesFor(path) ?? {}).length, 6);
  }
  assert.match(texts.b15, /noam_consent/);
  assert.match(texts.b18, /noam_territory/);
}

const quechua = registry.find(({ id }) => id === "qu");
assert.equal(quechua?.variedad, "Collao");
assert.equal(quechua?.etiqueta, "Quechua");
assert.deepEqual(homeAlternates, { es: "/", en: "/en", qu: "/qu", fr: "/fr", "zh-Hans": "/zh", ko: "/ko" });
assert.equal(siteLanguage("/en#about").id, "en");
assert.equal(siteLanguage("/en/").id, "en");
assert.equal(siteLanguage("/encuestas").id, "es");
assert.equal(siteLanguage("/qu").id, "qu");
assert.equal(translatedPath("/fr/privacy#cookies", siteLanguage("/qu")), "/qu/privacy#cookies");
assert.equal(translatedPath("/fr/products", siteLanguage("/")), "/products");
assert.equal(translatedPath("/products/some-tool", siteLanguage("/zh")), "/products/some-tool");
assert.equal(alternatesFor("/dataperu"), undefined);
console.log(`Idiomas: ${catalogs.length} catálogo(s), 9 secciones, 6 portadas disponibles.`);
