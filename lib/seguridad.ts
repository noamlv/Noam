import indicadores from "@/data/processed/seguridad/indicadores.json";
import homicidios from "@/data/processed/seguridad/homicidios.json";
import policia from "@/data/processed/seguridad/policia.json";
import presupuesto from "@/data/processed/seguridad/presupuesto.json";
import riesgos from "@/data/processed/seguridad/riesgos.json";
import violencia from "@/data/processed/seguridad/violencia.json";

export type Values = (number | null)[];
export type SecurityChartData = {
  title: string;
  kind: string;
  unit: string;
  labels: string[];
  series: { name: string; values: Values }[];
  areas?: Record<string, Values[]>;
};
export type SecurityReport = {
  id: string;
  title: string;
  period: string;
  summary: string;
  charts: SecurityChartData[];
};

const sources: Record<string, string> = {
  "0-0": "indicador-regional",
  "0-1": "indicadores-para-la-seguridad-ciudadana-en-gobiernos-sub-nacionales",
  "1-0": "reporte-de-indicadores-de-seguridad-ciudadana",
  "1-1": "dashboard-victimización-percepción-de-inseguridad-y-confianza-en-la-pnp",
  "2-0": "personas-desaparecidas-2",
  "2-1": "factores-de-riesgo-que-afectan-la-seguridad-ciudadana",
  "3-0": "violencia-contra-la-mujer-0",
  "3-1": "central-única-de-denuncias-1",
  "3-2": "reporte-violencia-contra-la-mujer",
  "3-3": "feminicidios",
  "3-4": "dashboards-denuncias-y-faltas-registradas",
  "3-5": "homicidios-0",
  "3-6": "incidencias-delictivas-nacional",
  "3-7": "reporte-de-denuncias-y-faltas-registradas",
  "4-0": "trata-de-personas-1",
  "5-0": "reporte-financiamiento-y-ejecución-presupuestal",
  "5-1": "financiamiento-y-ejecución-presupuestal-0",
  "6-0": "estado-de-comisarías-0",
  "6-1": "reporte-de-producción-policial",
  "6-2": "parque-automotor",
  "6-3": "reporte-de-personal-policial",
  "6-4": "personal-policial-de-la-pnp",
  "7-0": "conflictos-sociales"
};

const reports: SecurityReport[] = [...indicadores, ...homicidios, ...policia, ...presupuesto, ...riesgos, ...violencia];

export function securityReport(id: string) {
  const report = reports.find(item => item.id === id);
  if (!report || !sources[id]) throw new Error("Falta la fuente de seguridad " + id);
  return { ...report, source: "https://observatorio.mininter.gob.pe/content/" + sources[id] };
}

export function regionalComparison() {
  const police = securityReport("6-3");
  const budget = securityReport("5-0");
  const crimes = securityReport("3-7");
  const staffing = police.charts[0];
  const spending = budget.charts.find(c => c.title.startsWith("Presupuesto asignado por habitante al"))!;
  const rates = crimes.charts[1];
  // Los tres cuadros están ordenados de forma distinta y distinguen dos ámbitos de Lima.
  const rows = Object.entries(rates.areas!).map(([area, values]) => {
    const officers = staffing.series[1].values[staffing.labels.indexOf(area)];
    const soles = spending.series[0].values[spending.labels.indexOf(area)];
    const complaints = values[1].slice(0, 4);
    if (officers == null || soles == null || !complaints.every(v => v !== null)) {
      throw new Error("Serie regional incompleta: " + area);
    }
    return { area, officers, soles, complaints };
  });
  return {
    rows,
    labels: rates.labels.slice(0, 4),
    sources: [police.source, budget.source, crimes.source]
  };
}
