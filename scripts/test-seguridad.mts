import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { securityTopics } from "../lib/seguridad-topics.ts";
import { ranks, scenario } from "../lib/security-metrics.ts";

registerHooks({
  resolve(id, context, next) {
    if (!id.startsWith("@/data/processed/seguridad/")) return next(id, context);
    return { shortCircuit: true, url: new URL("../" + id.slice(2), import.meta.url).href, importAttributes: { type: "json" } };
  }
});
const { securityReport, regionalComparison } = await import("../lib/seguridad.ts");
const ids = securityTopics.flatMap(topic => topic.reports);
assert.equal(new Set(securityTopics.map(topic => topic.slug)).size, 13);
assert.deepEqual(ids.slice().sort(), [2, 2, 2, 8, 1, 2, 5, 1].flatMap((count, i) =>
  Array.from({ length: count }, (_, j) => i + "-" + j)));
const reports = ids.map(securityReport);
assert.equal(new Set(reports.map(r => r.source)).size, 23);
const charts = reports.flatMap(r => r.charts);
let points = 0;
for (const r of reports) {
  assert.ok(r.title && r.period && r.summary && r.charts.length);
  assert.match(r.source, /^https:\/\/observatorio\.mininter\.gob\.pe\/content\//);
}
for (const c of charts) {
  assert.ok(c.kind === "line" || c.kind === "bars");
  assert.ok(c.title && c.unit && c.labels.length && c.series.length && c.series.length <= 3);
  assert.equal(new Set(c.labels).size, c.labels.length, c.title);
  if (c.areas) assert.equal(Object.keys(c.areas).length, 26);
  for (const dataset of [c.series.map(s => s.values), ...Object.values(c.areas ?? {})]) {
    assert.equal(dataset.length, c.series.length);
    for (const series of dataset) {
      assert.equal(c.labels.length, series.length, c.title);
      assert.ok(series.some(Number.isFinite));
      for (const value of series) {
        if (value === null) continue;
        assert.ok(Number.isFinite(value), c.title);
        assert.ok(value >= 0 || (c.kind === "line" && c.unit === "%"), c.title);
        if (c.unit === "%") assert.ok(value <= 100);
        points++;
      }
    }
  }
}
const get = (id: string, i: number) => securityReport(id).charts[i];
const sum = (values: (number | null)[]) => values.reduce<number>((acc, n) => acc + (n ?? 0), 0);
const total = (id: string, i: number, j = 0) => sum(get(id, i).series[j].values);
for (const c of [get("3-7", 0), get("3-7", 2), ...securityReport("3-4").charts.slice(1), get("2-0", 0), get("6-2", 3)]) {
  c.series.forEach((s, j) => s.values.forEach((n, i) =>
    assert.equal(sum(Object.values(c.areas!).map(a => a[j][i])), n, c.title)));
}
assert.deepEqual(get("3-7", 0).areas!.Tumbes.map(pair => pair[2]), [562, 841]);
assert.deepEqual(get("3-7", 0).areas!.Piura.map(pair => pair[2]), [2685, 1121]);
assert.equal(get("3-7", 1).areas!["Apurímac"][1][6], null);
assert.equal(get("3-7", 1).areas!["Moquegua"][1][6], 0);
const counts = get("3-7", 0);
const rates = get("3-7", 1);
const positions = ranks(counts, rates, 2, 1);
for (const [name, expected] of Object.entries({
  "Lima Metropolitana": [7782, 1, 74, 4], Tumbes: [841, 5, 307, 1],
  "Madre de Dios": [151, 14, 72, 5], Moquegua: [72, 21, 35, 11]
})) {
  const result = positions.find(row => row.name === name)!;
  assert.deepEqual([result.count, result.byCount, result.rate, result.byRate], expected);
}
assert.equal(ranks(counts, rates, 6, 1).find(r => r.name === "Apurímac")!.byRate, null);
assert.ok(ranks(counts, rates, 6, 1).find(r => r.name === "Moquegua")!.byRate);
assert.equal(scenario(counts, 6, []).rows.length, 24);
assert.equal(scenario(counts, 2, ["Lima Metropolitana"]).after, 19526 - 7782);
for (const i of counts.labels.keys()) {
  for (const excluded of [[], ["Tumbes", "Piura"], Object.keys(counts.areas!)]) {
    const s = scenario(counts, i, excluded);
    assert.equal(s.before + sum(s.bars.map(b => b.delta)), s.after);
    if (!excluded.length && s.rows.length === 26) {
      assert.deepEqual([s.before, s.after], counts.series.map(s => s.values[i]));
    }
  }
}
assert.equal(total("3-6", 11)+total("3-6", 11, 1)+total("3-6", 12)+total("3-6", 12, 1), 303868);
assert.equal(total("6-2", 3), 20408);
assert.equal(total("2-0", 1)+total("2-0", 1, 1), 20947-55);
assert.equal(total("3-4", 0), 814564);
assert.equal(get("3-6", 0).series[0].values.at(-1), 785866);
assert.equal(total("3-5", 0), 2312);
assert.equal(total("3-5", 1), total("3-7", 2, 1));
const regions = Object.values(get("3-7", 2).areas!);
assert.deepEqual([0, 1].map(i => sum(regions.map(r => r[i][0]))), [2520, 2312]);
assert.equal(regions.filter(r => r[1][0]! > r[0][0]!).length, 6);
assert.equal(regions.filter(r => r[1][0]! < r[0][0]!).length, 18);
for (let i = 0; i < 2; i++) assert.equal(total("3-5", 2, i), get("3-5", 1).series[0].values[i]);
assert.deepEqual(get("3-5", 0).labels, get("3-5", 2).labels);
const monthlyDeaths = get("3-5", 0).series[0].values;
monthlyDeaths.forEach((value,i) => assert.ok(value! >= sum(get("3-5", 2).series.map(s=>s.values[i]))));
assert.equal(Math.max(...monthlyDeaths.map(Number)), monthlyDeaths[10]);
assert.equal(Math.min(...monthlyDeaths.map(Number)), monthlyDeaths[8]);
assert.equal(total("3-0", 2), 198924);
assert.equal(total("3-1", 0), 69100);
for (let i = 1; i < 8; i++) assert.equal(total("3-1", i), 2109);
assert.equal(total("4-0", 0), 5216);
for (const i of [2, 4]) {
  assert.equal(total("5-0", i), 2476892502);
  assert.equal(total("5-0", i, 1), 1926208489);
}
for (const i of [0, 1, 2]) assert.equal(total("6-2", i), 12704);
assert.equal(total("6-4", 1), 137308);
for (let i = 0; i < 5; i++) assert.equal(total("7-0", i), 374);
const { rows } = regionalComparison();
assert.equal(rows.length, 26);
const piura = rows.find(r => r.area === "Piura")!;
assert.deepEqual([piura.officers, piura.soles], [141, 61.2]);
assert.deepEqual(rows.filter(r => ["Huancavelica", "Tumbes"].includes(r.area))
  .map(r => [r.officers, r.complaints[2]]), [[317, 7], [318, 307]]);
console.log("Seguridad:", ids.length, "fuentes,", charts.length, "gráficos y", points, "valores verificados.");
