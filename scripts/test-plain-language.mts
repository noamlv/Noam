import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { departmentResearch } from "../lib/department-research.ts";

// These checks protect specific editorial regressions, not a machine-generated readability score.
const hubs = readdirSync("app").filter((name) => name.startsWith("analisis-")).map((name) => `app/${name}/page.tsx`);
for (const file of hubs) {
  const source = readFileSync(file, "utf8");
  const hero = source.match(/<Heading as="h1"[^>]*>([^<]+)<\/Heading>/)?.[1];
  assert.ok(hero && hero.trim().split(/\s+/).length <= 16, `${file}: keep the topic heading short`);
  assert.ok(!/Explorar preguntas y guía|Definir la necesidad|Primera definición|Diseñar un alcance/.test(source), `${file}: avoid ambiguous navigation labels`);
  assert.match(source, /href="\/toolkits\/[^"]+"[^>]*>Leer la guía</, `${file}: guide button describes its destination`);
  assert.match(source, /<Section id="decisiones">/, `${file}: analysis anchor remains available`);
}
const waste = readFileSync("app/analisis-datos-residuos-limpieza-publica/page.tsx", "utf8");
assert.match(waste, /href="\/dataperu\/temas\/residuos"[^>]*>Ver datos de residuos</);
const mdx = readFileSync("components/mdx/content-blocks.tsx", "utf8");
assert.ok(!mdx.includes('title="CTA"'), "Do not expose internal marketing labels to readers");
const resources = readFileSync("lib/platform-resource-catalog.ts", "utf8");
for (const name of readdirSync("content/toolkits").filter((name) => name.startsWith("tdr-"))) {
  const guide = readFileSync(`content/toolkits/${name}`, "utf8");
  const slug = name.replace(/\.mdx$/, "");
  if (resources.includes(`slug: "${slug}"`)) {
    const title = guide.match(/^title: "(.+)"/m)?.[1];
    assert.ok(title && resources.includes(`title: "${title}"`), `${slug}: catalog and guide should agree`);
  }
}
console.log(`Plain language OK: ${hubs.length} sector pages, direct data links, guide labels and resource titles.`);

const home = readFileSync("app/page.tsx", "utf8");
assert.ok(!home.includes("Consultoría para gobiernos y empresas"), "La portada abre directamente con el titular");
assert.ok(!home.includes("proofSignals"), "Do not restore internal counters in the home hero");
assert.ok(!home.includes("hero.caption") && !home.includes("hero.eyebrow"), "Keep editorial slogans off the hero image");
assert.ok(home.includes("<Relieve>") && home.includes("</Relieve>"), "Se conserva la portada Relieve");
const hero = home.slice(home.indexOf('<Heading as="h1"'), home.indexOf("</Relieve>"));
assert.match(hero, />\s*Soluciones para decidir mejor\s*<\/Heading>/);
assert.match(hero, />\s*Ayudamos a gobiernos y empresas a decidir dónde invertir y a medir los resultados de sus proyectos\.\s*<\/p>/);
assert.equal(hero.match(/<Button\b/g)?.length, 1);
assert.match(hero, /href="\/products"[^>]*>\s*Conoce nuestras herramientas\s*</);
assert.match(hero, /href="\/contact\?interest=reunion&from=\/"[^>]*>\s*Solicitar una reunión\s*</);
const contact = readFileSync("app/contact/page.tsx", "utf8");
assert.ok(!/Contacto directo y trazable|infraestructura persistente|almacenar de forma persistente/.test(contact), "Contact copy is for visitors, not developers");
const barometer = readFileSync("app/barometro-ciudadano/page.tsx", "utf8");
assert.ok(barometer.includes("La encuesta es de IMASEN"));
assert.ok(barometer.includes("no describen la opinión actual"));
assert.ok(readFileSync("app/sitemap.ts", "utf8").includes('"/barometro-ciudadano"'));

function publicFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) return ["admin", "api", "portal", "en"].includes(entry.name) ? [] : publicFiles(file);
    return /\.(tsx|mdx)$/.test(file) ? [file] : [];
  });
}

const reviewedFiles = [...publicFiles("app"), ...publicFiles("components"), ...publicFiles("content")];
for (const file of reviewedFiles) {
  const source = readFileSync(file, "utf8");
  assert.doesNotMatch(source, /intervenciónnos|intervenciónlo|alcance discutible|sin fingir un cliente|capa confiable/, `${file}: avoid confusing or internal copy`);
  assert.doesNotMatch(source, /\[\/contact(?:\?[^\]]*)?\]\(/, `${file}: contact links need a readable label`);
}
for (const research of departmentResearch) {
  assert.ok(research.thesis.split(/\s+/).length <= 65, `${research.department}: keep the introduction concise`);
  assert.equal(research.problems.length, 4, `${research.department}: preserve problem coverage`);
  assert.equal(research.opportunities.length, 3, `${research.department}: preserve opportunity coverage`);
}
for (const code of ["04", "05"]) {
  const research = departmentResearch.find((item) => item.code === code)!;
  assert.equal(research.evidenceBase?.scope, "macroregional", "Preliminary evidence must not be presented as departmental research");
  assert.match(research.thesis, /preliminar/, "The introduction must retain its preliminary status");
}
assert.match(readFileSync("components/dataperu/department-research-brief.tsx", "utf8"), /No presentamos estas oportunidades como mercados garantizados/);
console.log(`Site language OK: ${reviewedFiles.length} public files and 25 departmental introductions checked.`);
