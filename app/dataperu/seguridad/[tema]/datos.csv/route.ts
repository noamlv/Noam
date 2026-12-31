import { regionalComparison, securityReport } from "@/lib/seguridad";
import { securityTopics } from "@/lib/seguridad-topics";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return securityTopics.map(topic => ({ tema: topic.slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ tema: string }> }) {
  const { tema } = await params;
  const topic = securityTopics.find(item => item.slug === tema);
  if (!topic) return new Response(null, { status: 404 });
  const rows: (string | number | null)[][] = [
    ["Reporte", "Periodo y ámbito", "Gráfico", "Filtro territorial", "Serie", "Categoría", "Valor", "Unidad", "Fuente"]
  ];
  if (tema === "regiones") {
    const { rows: areas, sources, labels } = regionalComparison();
    for (const { area, officers, soles, complaints } of areas) {
      const base = ["Comparación regional", "Noviembre de 2026", "Recursos y denuncias", area];
      rows.push([...base, "PNP", "Policías en comisarías", officers, "efectivos por 100 000 habitantes", sources[0]]);
      rows.push([...base, "PP0030", "Presupuesto asignado", soles, "S/ por habitante", sources[1]]);
      complaints.forEach((v, i) => rows.push([base[0], "Enero a noviembre de 2026", base[2], area,
        "SIDPOL", labels[i], v, "denuncias por 100 000 habitantes", sources[2]]));
    }
  }
  const reports = topic.reports.map(securityReport);
  if (tema === "homicidios") {
    const byPlace = securityReport("3-7");
    reports.push({ ...byPlace, charts: [byPlace.charts[2]] });
  }
  for (const report of reports) {
    for (const c of report.charts) {
      const groups = { [c.areas ? "Perú" : ""]: c.series.map(s => s.values), ...c.areas };
      for (const [area, series] of Object.entries(groups)) {
        series.forEach((values, j) => values.forEach((v, i) => {
          rows.push([report.title, report.period, c.title, area, c.series[j].name, c.labels[i], v, c.unit, report.source]);
        }));
      }
    }
  }
  const csv = rows.map(row => row.map(cell => typeof cell === "string" ? '"' + cell.replaceAll('"', '""') + '"' : cell).join(",")).join("\r\n");
  return new Response("\uFEFF" + csv, { headers: {
    "Content-Type": "text/csv; charset=utf-8",
    "Content-Disposition": 'attachment; filename="seguridad-' + tema + '.csv"'
  } });
}
