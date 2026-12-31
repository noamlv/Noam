import type { SecurityChartData } from "./seguridad";

export function ranks(counts: SecurityChartData, rates: SecurityChartData, crime: number, year: number) {
  const areas = Object.keys(counts.areas!);
  const rows = areas.map((name) => ({
    name,
    count: counts.areas![name][year][crime],
    rate: rates.areas![name][year][crime]
  }));
  function rank(field: "count" | "rate", value: number | null) {
    return value === null ? null : 1 + rows.filter((r) => r[field] !== null && r[field]! > value).length;
  }
  return rows
    .map((r) => ({ ...r, byCount: rank("count", r.count), byRate: rank("rate", r.rate) }))
    .sort((a, b) => (a.byCount ?? Infinity) - (b.byCount ?? Infinity) || a.name.localeCompare(b.name, "es"));
}

export function scenario(counts: SecurityChartData, crime: number, exclusions: string[]) {
  const rows = Object.entries(counts.areas!)
    .flatMap(([name, years]) => {
      const before = years[0][crime],
        after = years[1][crime];
      return before === null || after === null ? [] : [{ name, before, after, delta: after - before }];
    })
    .sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta));
  const selected = rows.filter((r) => !exclusions.includes(r.name));
  const before = selected.reduce((s, r) => s + r.before, 0);
  const after = selected.reduce((s, r) => s + r.after, 0);
  const steps = selected.slice(0, 5).map(({ name, delta }) => ({ name, delta }));
  if (selected.length > 5)
    steps.push({
      name: "Otros " + (selected.length - 5),
      delta: selected.slice(5).reduce((s, r) => s + r.delta, 0)
    });
  let running = before;
  const bars = steps.map(({ name, delta }) => ({ name, delta, from: running, to: (running += delta) }));
  return { rows, selected, before, after, bars };
}
