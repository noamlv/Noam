import type { SolutionSlug } from "@/lib/solutions";
import type { Topic } from "@/types/content";

export type EditorialPillar = {
  topic: Topic;
  eyebrow: string;
  title: string;
  description: string;
  thesis: string;
  accent: string;
  questions: string[];
  solutionSlugs: SolutionSlug[];
  primaryHref: string;
  primaryLabel: string;
};

export const editorialPillars: Record<Topic, EditorialPillar> = {
  gobierno: {
    topic: "gobierno",
    eyebrow: "Gobierno y gestión pública",
    title: "Presupuesto y servicios públicos",
    description: "Compara cuánto gasta cada municipio y qué servicios llegan a la población.",
    thesis: "Para usar los datos en la gestión hace falta definir qué problema se revisará, quién es responsable y qué recursos y plazos están disponibles.",
    accent: "#b95337",
    questions: ["¿Qué debe priorizar una nueva gestión?", "¿Cómo seguir inversión y servicios?", "¿Qué cambia entre territorios?"],
    solutionSlugs: ["diagnostico-agenda-territorial", "linea-base-evaluacion-programas", "observatorio-gestion-inversiones", "encuestas-escucha-ciudadana"],
    primaryHref: "/sectors/public-sector",
    primaryLabel: "Soluciones para gobiernos"
  },
  inversion: {
    topic: "inversion",
    eyebrow: "Inversión y territorio",
    title: "Evaluación de mercados y ubicaciones",
    description: "Contrasta demanda, accesos y riesgos antes de elegir una sede.",
    thesis: "Antes de invertir conviene comprobar la demanda, el acceso, los costos, los servicios y los riesgos de cada ubicación. Los datos públicos son un punto de partida que debe contrastarse en campo.",
    accent: "#a17a24",
    questions: ["¿Dónde conviene invertir?", "¿Qué riesgos deben validarse?", "¿Qué cambia la viabilidad operativa?"],
    solutionSlugs: ["inteligencia-territorial-inversion", "monitoreo-entorno-impacto", "encuestas-escucha-ciudadana"],
    primaryHref: "/sectors/companies",
    primaryLabel: "Soluciones para empresas"
  },
  ia: {
    topic: "ia",
    eyebrow: "IA y transformación",
    title: "IA en el trabajo con documentos",
    description: "Aprende a probar una tarea con IA, detectar errores y definir quién revisa los resultados.",
    thesis: "Empieza por una tarea que necesite mejorar. Antes de probar la IA, define los datos que puede usar, cómo revisar las respuestas y qué resultados permitirían continuar o detener la prueba.",
    accent: "#475c63",
    questions: ["¿Qué proceso vale la pena intervenir?", "¿Qué datos y controles hacen falta?", "¿Cómo medir antes de escalar?"],
    solutionSlugs: ["ia-procesos-publicos"],
    primaryHref: "/services/ia-transformacion-gestion",
    primaryLabel: "IA para la gestión"
  }
};

export const editorialCollections = [
  { type: "insights" as const, label: "Estudios", description: "Consulta los hallazgos y cómo se obtuvieron.", href: "/insights" },
  { type: "indicators" as const, label: "Indicadores", description: "Revisa cómo se calcula cada cifra antes de citarla.", href: "/indicators" },
  { type: "toolkits" as const, label: "Métodos y guías", description: "Usa las plantillas para preparar una encuesta o una evaluación.", href: "/toolkits" },
  { type: "cases" as const, label: "Casos", description: "Conoce el problema de cada institución y lo que entregamos.", href: "/cases" }
];
