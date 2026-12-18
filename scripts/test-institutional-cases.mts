import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { getInstitutionalCases, getInstitutionalCasesForService } from "../lib/institutional-cases.ts";

const cases = await getInstitutionalCases();
assert.equal(cases.length, 4, "Se esperan cuatro consultorías institucionales");

const expectedClients = new Set(["Jurado Nacional de Elecciones (JNE)", "CONCYTEC", "Instituto Peruano del Deporte (IPD)", "Gobierno Regional del Cusco"]);

for (const item of cases) {
  assert.ok(item.client && expectedClients.has(item.client), `Cliente institucional inesperado: ${item.client}`);
  assert.ok(item.logo?.startsWith("/images/institutions/"), `Falta logo local para ${item.slug}`);
  assert.ok(item.logoAlt, `Falta texto alternativo para ${item.slug}`);
  assert.ok(fs.existsSync(path.join(process.cwd(), "public", item.logo!.replace(/^\//, ""))), `No existe el activo ${item.logo}`);
  assert.ok(item.disclosure, `Falta divulgación responsable para ${item.slug}`);
}

assert.equal((await getInstitutionalCasesForService("estudios-diagnosticos-evaluacion")).length, 2);
assert.equal((await getInstitutionalCasesForService("observatorios-sistemas-decision")).length, 1);
assert.equal((await getInstitutionalCasesForService("ia-transformacion-gestion")).length, 0);

const jne = cases.find((item) => item.slug === "jne-erm-2026");
assert.deepEqual(jne?.resources?.map((r) => r.href), ["/jne-2026/", "/jne-2026/fuentes.html"]);
for (const resource of jne?.resources ?? []) {
  const file = resource.href.endsWith("/") ? resource.href + "index.html" : resource.href;
  assert.ok(fs.existsSync(path.join(process.cwd(), "public", file)), file);
}
console.log("Institutional cases OK: 4 casos, logos locales y relaciones de servicio verificadas");
