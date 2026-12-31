import { facilities, medals, quarters, support, padBySport2025, participation2025 } from "@/data/processed/ipd-deporte.json";
import breakdowns from "@/data/processed/pad-breakdowns.json";
import { getAnalysisSnapshot } from "@/lib/analysis-library";
import { athleteRelationshipRows } from "@/lib/analysis-report";

export const dynamic = "force-static";

export function GET() {
  const rows: (string | number | null)[][] = [[
    "Periodo", "Trimestre", "Territorio", "Indicador", "Categoría", "Valor", "Fuente"
  ]];
  medals.years.forEach((year, i) => {
    const source = year === 2020 ? "IPD 2024 p. 70" : "IPD 2025 p. 74";
    for (const [label, values] of Object.entries({ Total: medals.total, Oro: medals.gold, Plata: medals.silver, Bronce: medals.bronze })) {
      rows.push([year, "", "Perú", "Medallas internacionales", label, values[i], source]);
    }
  });
  support.years.forEach((year, i) => {
    for (const [label, values] of Object.entries({ Total: support.total, PAD: support.pad, Maratonistas: support.marathon })) {
      rows.push([year, "", "Perú", "Beneficiarios", label, values[i], "IPD 2025 p. 43"]);
    }
  });
  for (const [sport, count] of Object.entries(padBySport2025)) {
    rows.push([2025, "", "Perú", "Beneficiarios del PAD por federación", sport, count, "IPD 2025 p. 45"]);
  }
  rows.push([2025, "", "Perú", "Beneficiarios de maratonistas por federación", "Atletismo", support.marathon.at(-1)!, "IPD 2025 p. 45"]);
  const addSupport = (period: string, dimension: string, label: string, amount: number, records: number) => {
    for (const [metric, value] of Object.entries({ "Monto (S/)": amount, Registros: records, "Promedio por registro (S/)": Number((amount / records).toFixed(2)) })) {
      rows.push([period, "", "Perú", metric + " por " + dimension, label, value, "IPD, datos abiertos del PAD"]);
    }
  };
  for (const [dimension, groups] of Object.entries({ "federación": breakdowns.federation, "lugar de nacimiento": breakdowns.birthplace })) {
    for (const group of groups) addSupport("2013-01 a 2025-09", dimension, group.label, group.value, group.records);
  }
  for (const row of athleteRelationshipRows(getAnalysisSnapshot("apoyo-deportista")!)) {
    addSupport(row.partial ? "2025-01 a 2025-09" : String(row.year), "modalidad", row.modality, row.amount, row.records);
  }
  for (const [region, counts] of Object.entries(participation2025.regions)) {
    counts.forEach((n, i) => rows.push([2025, "", region, i === 7 ? "Actividades del IPD" : "Participantes por región",
      participation2025.columns[i], n, "IPD 2025 p. 22"]));
  }
  for (const [area, counts] of Object.entries(participation2025.activities)) {
    counts.forEach((n, i) => rows.push([2025, "", "Perú", (i === 7 ? "Actividades: " : "Participantes: ") + area,
      participation2025.columns[i], n, "IPD 2025 p. 13"]));
  }
  facilities.types.forEach((type, i) => {
    facilities.years.forEach((year, j) => rows.push([year, "", "Perú", "Instalaciones municipales", type, facilities.history[i][j], "INEI RENAMU / IPD 2025 p. 204"]));
    for (const [region, values] of Object.entries(facilities.regions)) {
      rows.push([2025, "", region, "Instalaciones municipales", type, values[i], "INEI RENAMU / IPD 2025 p. 205"]);
    }
  });
  quarters.forEach((q, i) => {
    const source = "IPD 2026 T" + (i + 1);
    rows.push([2025, i+1, "Perú", "Participantes en campañas", "Total", q.previous, source + " p. 4"]);
    rows.push([2026, i+1, "Perú", "Participantes en campañas", "Total", q.participants, source + " p. 4"]);
    if (q.limaMetro != null) rows.push([2026, i+1, "Lima Metropolitana", "Participantes en campañas", "Total", q.limaMetro, source + " p. 4"]);
    for (const [label, value] of Object.entries({ Total: q.visits, Salud: q.health, "Evaluaciones previas a la competencia": q.evaluations })) {
      rows.push([2026, i+1, "Perú", "Atenciones biomédicas", label, value, source + " p. 9"]);
    }
  });
  const csv = rows.map(row => row.map(v => typeof v === "string" ? '"' + v.replaceAll('"', '""') + '"' : v).join(",")).join("\r\n");
  return new Response("\ufeff" + csv + "\r\n", { headers: {
    "Content-Type": "text/csv; charset=utf-8",
    "Content-Disposition": 'attachment; filename="dataperu-deporte.csv"'
  } });
}
