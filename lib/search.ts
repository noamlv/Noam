import { otherLanguages, translatedSections } from "@/lib/site-languages";
import { catalogPages, siteCatalog } from "@/lib/site-catalog";
import { getAllContent } from "@/lib/content";
import { getManagedPlatformCatalog } from "@/lib/platform-products";
import { getManagedPlatformResources } from "@/lib/platform-resources";
import { municipalities } from "@/lib/dataperu";
import { departmentProfiles } from "@/lib/dataperu-departments";
import { peruTerritories } from "@/lib/peru-territories";
import { sectorPractices } from "@/lib/sector-practices";
import { solutions } from "@/lib/solutions";
import { searchEntries, type SearchEntry, type SearchFilters } from "@/lib/search-core";
import { briefEditions } from "@/lib/brief";
import { buildTerritorySearchEntries } from "@/lib/territory-search";
import { platformCatalog } from "@/lib/platform-catalog";
import { platformResourceCatalog } from "@/lib/platform-resource-catalog";
import { analysisLibrary } from "@/lib/analysis-library";
import { deliverableSamples } from "@/lib/deliverable-samples";
import { sectorTopics } from "@/lib/dataperu-sectors";
import { planometroAxes, planometroParties } from "@/lib/planometro";
import { departmentResearch } from "@/lib/department-research";
import { publicSearchPages } from "@/lib/public-search-pages";
import { securityPath, securityTopics } from "@/lib/seguridad-topics";

const localizedEntries = otherLanguages.flatMap(({ id, etiqueta, ruta }) => {
  const t = siteCatalog(id);
  const pages = catalogPages(t);
  const entries = translatedSections.map((section): SearchEntry => ({
    id: "page:" + id + ":" + section, href: ruta + "/" + section, label: etiqueta,
    kind: section === "products" ? "product" : section === "services" ? "solution" : "evidence",
    ...pages[section]
  }));
  if (id !== "en") entries.push({
    id: "home:" + id, href: ruta, label: etiqueta, title: t.h0, description: t.h1,
    kind: "evidence", keywords: [etiqueta, t.n0, "Noam"]
  });
  return entries;
});

const curatedEntries: SearchEntry[] = [
  { id: "product:dataperu-security", title: "Seguridad en el Perú", description: "Compara denuncias por región, victimización, recursos policiales y presupuesto municipal.", href: securityPath, kind: "product", label: "DataPerú", topic: "gobierno", keywords: ["seguridad ciudadana", "MININTER", "PNP", "delitos", "SIDPOL", "Observatorio"] },
  ...securityTopics.map(({ title, slug, description }): SearchEntry => ({
    id: "security:" + slug, title, description, href: securityPath + "/" + slug, kind: "product",
    label: "DataPerú · Seguridad", topic: "gobierno", keywords: ["seguridad ciudadana", "MININTER", "PNP", slug]
  })),
  { id: "product:dataperu-sport", title: "Deporte en el Perú", description: "Medallas, apoyo al deportista por federación, instalaciones municipales y participación por sexo y edad.", href: "/dataperu/deporte", kind: "product", label: "DataPerú", topic: "gobierno", keywords: ["deporte", "IPD", "medallas", "estadios", "piscinas", "infraestructura deportiva", "losas", "PAD", "maratonistas", "federaciones", "participación deportiva"] },
  { id: "product:dataperu-analysis", title: "DataPerú: análisis por tema", description: "Páginas con datos, gráficos y fuentes de residuos, planeamiento, discapacidad y deporte. Consulta y filtra los datos en cada página.", href: "/dataperu/analisis", kind: "product", label: "Análisis de DataPerú", topic: "gobierno", featured: true, keywords: ["análisis", "dashboard", "gráficos", "residuos", "discapacidad", "deporte", "planeamiento"] },
  { id: "product:citizen-barometer", title: "Barómetro ciudadano", description: "Análisis de encuestas y opinión pública. Consulta el estudio de IMASEN de enero de 2026, sus resultados y metodología.", href: "/barometro-ciudadano", kind: "product", label: "Encuestas analizadas", topic: "gobierno", featured: true, keywords: ["encuestas", "opinión pública", "barómetro", "IMASEN"] },
  { id: "study:panorama", title: "Panorama municipal del Perú 2025", description: "Estudio insignia sobre 1,891 municipalidades, capacidades, recursos e inversión.", href: "/dataperu/panorama-municipal-2025", kind: "evidence", label: "Estudio insignia", topic: "gobierno", featured: true, keywords: ["municipalidades", "gobierno local", "RENAMU", "MEF", "Perú"], date: "2026-07-16" },
  { id: "product:municipios", title: "Perfiles municipales de DataPerú", description: "Buscador nacional con perfiles, proyectos, presupuesto y capacidades de 1,891 municipalidades.", href: "/dataperu/municipios", kind: "product", label: "Datos territoriales", topic: "gobierno", featured: true, keywords: ["ubigeo", "municipio", "alcaldía", "distrito", "provincia"] },
  { id: "product:departamentos", title: "Atlas departamental de DataPerú", description: "Veinticinco perfiles para comparar contexto, recursos, inversión y heterogeneidad territorial.", href: "/dataperu/departamentos", kind: "product", label: "Atlas territorial", topic: "inversion", keywords: ["regiones", "departamentos", "mapa", "territorio"] },
  { id: "product:territorial-agendas", title: "Problemas y oportunidades por departamento del Perú", description: "Explorador de 25 agendas territoriales con problemas públicos, poblaciones afectadas, decisiones y oportunidades por validar.", href: "/dataperu/agendas-territoriales", kind: "product", label: "Agendas territoriales", topic: "gobierno", featured: true, keywords: ["problemas por región", "problemas por departamento", "agenda territorial", "población afectada", "oportunidades regionales", "agua", "empleo", "seguridad", "agricultura", "turismo", "minería", "gobierno regional", "municipalidad", "Perú"] },
  { id: "product:water-sanitation", title: "Agua y saneamiento por distrito en Perú", description: "Explorador de cobertura de agua y servicio higiénico por red pública para 1,892 distritos con resultados oficiales de los Censos Nacionales 2025.", href: "/dataperu/agua-saneamiento", kind: "product", label: "Datos territoriales", topic: "gobierno", featured: true, keywords: ["agua por red pública", "saneamiento", "servicio higiénico", "desagüe", "brecha de agua", "censo 2025", "INEI", "distrito", "municipalidad", "viviendas", "Perú"] },
  { id: "product:education", title: "Matrícula escolar por distrito en Perú", description: "Explorador de matrícula EBR, nivel, ámbito, gestión y procedencia del dato para 1,892 distritos con información oficial del Minedu 2025.", href: "/dataperu/educacion", kind: "product", label: "Datos territoriales", topic: "gobierno", featured: true, keywords: ["educación", "matrícula escolar", "matrícula EBR", "educación básica regular", "Minedu", "Censo Educativo", "inicial", "primaria", "secundaria", "educación rural", "UGEL", "DRE", "distrito", "municipalidad", "Perú"] },
  { id: "electoral:erm", title: "Elecciones regionales y municipales 2026", description: "Inteligencia para preparar elección, transferencia y primeros meses de gestión subnacional.", href: "/electoral/erm-2026", kind: "product", label: "Elecciones y gestión", topic: "gobierno", featured: true, keywords: ["ERM", "alcaldes", "gobernadores", "transferencia", "100 días"] },
  {
    id: "jne:estudio", title: "Competir bajo amenaza", href: "/jne2026",
    description: "Estudio del JNE sobre extorsión, intimidación y decisiones de campaña en las elecciones regionales y municipales de 2026.",
    kind: "evidence", label: "Estudio del JNE", topic: "gobierno",
    keywords: ["Jurado Nacional de Elecciones", "ERM 2026", "candidaturas", "violencia electoral"]
  },
  {
    id: "jne:presentacion", title: "Presentación de Competir bajo amenaza", href: "/jne2026/presentacion",
    description: "Presentación del estudio del JNE con un mapa interactivo de 108 episodios de campaña y testimonios sobre las amenazas.",
    kind: "evidence", label: "Presentación", topic: "gobierno",
    keywords: ["Jurado Nacional de Elecciones", "ERM 2026", "extorsión", "diapositivas", "mapa de casos"]
  },
  {
    id: "jne:informes", title: "Informes de Competir bajo amenaza", href: "/jne-2026/fuentes.html",
    description: "Informes del estudio del JNE sobre extorsión, denuncias policiales, alertas, riesgos electorales, episodios de campaña y entrevistas.",
    kind: "evidence", label: "Informes", topic: "gobierno",
    keywords: ["Jurado Nacional de Elecciones", "ERM 2026", "fuentes", "ENAPRES", "SIDPOL", "PREVENCOPE"]
  },
  { id: "product:scope", title: "Diseñador de alcance NOAM", description: "Convierte una necesidad institucional en un brief inicial para estudios, observatorios o IA.", href: "/diagnostico", kind: "product", label: "Herramienta", topic: "gobierno", keywords: ["brief", "cotización", "alcance", "proyecto", "consultoría"] },
  { id: "guide:service-directory", title: "Servicios de análisis de datos para gobiernos y empresas", description: "Directorio para encontrar diagnósticos, evaluaciones, encuestas, observatorios, dashboards, estudios de mercado e IA por decisión o tema de gestión.", href: "/services", kind: "solution", label: "Directorio de servicios", topic: "gobierno", featured: true, keywords: ["servicios de análisis de datos", "consultoría de datos", "consultoría gobierno", "estudio", "diagnóstico", "línea de base", "evaluación de impacto", "encuesta", "observatorio", "dashboard", "visor", "inteligencia artificial", "municipalidad", "gobierno regional", "gobierno nacional", "empresa", "Perú"] },
  { id: "guide:contract-analysis", title: "Cómo abordar un problema con análisis de datos", description: "Guía para elegir entre diagnóstico, línea de base, evaluación, encuesta, observatorio, dashboard o IA aplicada antes de solicitar una propuesta.", href: "/contratar-analisis-datos", kind: "solution", label: "Guía de orientación", topic: "gobierno", featured: true, keywords: ["consultoría", "servicio", "contratar", "análisis de datos", "estudio", "línea de base", "evaluación de impacto", "encuesta", "dashboard", "observatorio", "gobierno regional", "municipalidad"] },
  { id: "guide:baseline-evaluation", title: "Línea de base y evaluación de programas", description: "Guía para elegir entre evaluabilidad, línea de base, seguimiento y evaluaciones de diseño, proceso, resultados o impacto.", href: "/linea-base-evaluacion-impacto", kind: "solution", label: "Guía de evaluación", topic: "gobierno", featured: true, keywords: ["línea de base", "evaluación de impacto", "evaluación de resultados", "evaluación de programas", "evaluabilidad", "monitoreo", "seguimiento", "indicadores", "política pública", "proyecto social", ] },
  { id: "guide:territorial-diagnosis", title: "Diagnóstico territorial para gobiernos y empresas", description: "Guía para convertir datos, brechas, población, capacidades, actores, riesgos y oportunidades de un distrito, provincia o región en prioridades verificables.", href: "/diagnostico-territorial", kind: "solution", label: "Guía territorial", topic: "gobierno", featured: true, keywords: ["diagnóstico territorial", "diagnóstico municipal", "diagnóstico regional", "diagnóstico institucional", "brechas territoriales", "análisis territorial", "gobierno regional", "municipalidad provincial", "municipalidad distrital", "PDLC", "inversión pública", ] },
  { id: "guide:surveys-opinion", title: "Encuestas y estudios de opinión para gobiernos y empresas", description: "Guía para elegir y plantear encuestas de satisfacción, experiencia, necesidades, opinión pública, mercado o seguimiento con resultados interpretables.", href: "/encuestas-estudios-opinion", kind: "solution", label: "Guía de encuestas", topic: "gobierno", featured: true, keywords: ["encuestas", "estudio de opinión", "opinión pública", "satisfacción ciudadana", "satisfacción de usuarios", "experiencia del cliente", "estudio de mercado", "muestra", "trabajo de campo", "focus group", "municipalidad", "gobierno regional", ] },
  { id: "guide:observatories-dashboards", title: "Observatorios, dashboards y visores para gobiernos y empresas", description: "Guía para elegir y plantear tableros, observatorios, visores geográficos y sistemas de seguimiento con indicadores, alertas, responsables y operación sostenible.", href: "/observatorios-dashboards-visores", kind: "solution", label: "Guía de sistemas de decisión", topic: "gobierno", featured: true, keywords: ["observatorio", "dashboard", "tablero de control", "visor geográfico", "visor territorial", "GIS", "SIG", "sistema de seguimiento", "monitoreo", "indicadores", "alertas", "sala de situación", "inversión pública", "proyectos", "servicios públicos", "municipalidad", "gobierno regional", ] },
  { id: "guide:ai-automation", title: "IA y automatización para gobiernos y empresas", description: "Guía para seleccionar casos de uso, diseñar controles y probar pilotos de inteligencia artificial con línea de base, supervisión y métricas antes de escalar.", href: "/ia-automatizacion-gobiernos-empresas", kind: "solution", label: "Guía de IA aplicada", topic: "ia", featured: true, keywords: ["inteligencia artificial", "IA", "automatización", "chatbot", "asistente virtual", "IA documental", "búsqueda documental", "clasificación de documentos", "piloto de IA", "gobernanza de IA", "riesgo algorítmico", "supervisión humana", "gobierno digital", "municipalidad", "empresa"] },
  { id: "guide:market-territorial-intelligence", title: "Estudios de mercado e inteligencia territorial en Perú", description: "Guía para dimensionar demanda, investigar clientes, analizar sectores, comparar territorios y evaluar localizaciones antes de invertir o expandirse.", href: "/estudios-mercado-inteligencia-territorial", kind: "solution", label: "Guía de mercado y territorio", topic: "inversion", featured: true, keywords: ["estudio de mercado", "investigación de mercado", "inteligencia de mercado", "inteligencia territorial", "tamaño de mercado", "demanda potencial", "segmentación", "localización", "expansión", "inversión", "competencia", "cadena de valor", "área de influencia", "regiones del Perú", ] },
  { id: "guide:citizen-security-data", title: "Análisis de datos para seguridad ciudadana municipal y regional", description: "Guía para diagnosticar, focalizar, escuchar, monitorear y evaluar intervenciones de seguridad ciudadana con evidencia territorial.", href: "/analisis-datos-seguridad-ciudadana", kind: "solution", label: "Guía sectorial", topic: "gobierno", featured: true, keywords: ["seguridad ciudadana", "diagnóstico de seguridad", "observatorio de seguridad", "mapa del delito", "victimización", "percepción de inseguridad", "serenazgo", "patrullaje integrado", "CODISEC", "COPROSEC", "CORESEC", "CONASEC", "plan de acción de seguridad ciudadana", "PASC", "municipalidad", "gobierno regional", ] },
  { id: "guide:waste-public-cleaning-data", title: "Análisis de datos para residuos sólidos y limpieza pública", description: "Guía para medir cobertura, optimizar rutas, conciliar flujos, ampliar valorización y conducir el servicio municipal.", href: "/analisis-datos-residuos-limpieza-publica", kind: "solution", label: "Guía sectorial", topic: "gobierno", featured: true, keywords: ["residuos sólidos", "limpieza pública", "recolección de residuos", "recolección de basura", "optimización de rutas", "rutas de recolección", "SIGERSOL", "PIGARS", "valorización", "reciclaje", "relleno sanitario", "botadero", "arbitrios", "municipalidad", ] },
  { id: "guide:disaster-risk-data", title: "Análisis de datos para la gestión del riesgo de desastres", description: "Guía para comprender escenarios, priorizar medidas, preparar continuidad, operar un COEL y evaluar la respuesta territorial.", href: "/analisis-datos-gestion-riesgo-desastres", kind: "solution", label: "Guía sectorial", topic: "gobierno", featured: true, keywords: ["gestión del riesgo de desastres", "GRD", "SINAGERD", "PLANAGERD", "SIGRID", "PPRRD", "evaluación de riesgos", "escenario de riesgo", "mapa de peligros", "vulnerabilidad", "COEL", "COER", "continuidad operativa", "plan de contingencia", "municipalidad", "gobierno regional", ] },
  { id: "guide:local-economic-development", title: "Análisis de datos para desarrollo económico local", description: "Guía para diagnosticar tejido productivo, empleo, cadenas de valor, mercados, barreras y resultados de una agenda económica territorial.", href: "/analisis-datos-desarrollo-economico-local", kind: "solution", label: "Guía sectorial", topic: "inversion", featured: true, keywords: ["desarrollo económico local", "DEL", "MYPE", "tejido empresarial", "empleo local", "empleabilidad", "cadenas de valor", "proveedores locales", "formalización", "licencias de funcionamiento", "productividad", "competitividad", "mercados", "PROCOMPITE", "municipalidad", "gobierno regional", ] },
  { id: "guide:environmental-management-data", title: "Análisis de datos para la gestión ambiental", description: "Guía para diagnosticar presiones, diseñar monitoreo, ordenar instrumentos, focalizar fiscalización y evaluar respuestas ambientales.", href: "/analisis-datos-gestion-ambiental", kind: "solution", label: "Guía sectorial", topic: "gobierno", featured: true, keywords: ["gestión ambiental", "diagnóstico ambiental", "monitoreo ambiental", "observatorio ambiental", "fiscalización ambiental", "PLANEFA", "EFA local", "SLGA", "SRGA", "CAM", "CAR", "calidad ambiental", "agua", "aire", "suelo", "ruido", "contaminación", "OEFA", "MINAM", "municipalidad", "gobierno regional", ] },
  { id: "guide:water-sanitation-data", title: "Análisis de datos para agua y saneamiento", description: "Guía para diagnosticar acceso, calidad, continuidad, prestación rural, sostenibilidad e inversiones de agua y saneamiento.", href: "/analisis-datos-agua-saneamiento", kind: "solution", label: "Guía sectorial", topic: "gobierno", featured: true, keywords: ["agua potable", "saneamiento", "alcantarillado", "agua segura", "continuidad", "calidad del agua", "DATASS", "ATM", "organización comunal", "JASS", "prestador", "SUNASS", "brecha de saneamiento", "interrupciones de agua", "inversión en saneamiento", "municipalidad", "gobierno regional", ] },
  { id: "guide:mobility-transport-data", title: "Análisis de datos para movilidad y transporte", description: "Guía para diagnosticar viajes, transporte público, seguridad vial, accesibilidad, logística e inversiones urbanas.", href: "/analisis-datos-movilidad-transporte", kind: "solution", label: "Guía sectorial", topic: "gobierno", featured: true, keywords: ["movilidad urbana", "transporte urbano", "PMUS", "plan de movilidad", "transporte público", "origen destino", "aforo vehicular", "seguridad vial", "siniestros de tránsito", "tráfico", "congestión", "peatones", "ciclovías", "accesibilidad", "Promovilidad", "ONSV", "municipalidad provincial", ] },
  { id: "guide:urban-cadastre-data", title: "Análisis de catastro, desarrollo urbano y territorio", description: "Guía para integrar catastro municipal, crecimiento urbano, suelo, zonificación, servicios, riesgos e inversiones con evidencia geoespacial.", href: "/analisis-catastro-desarrollo-urbano-territorial", kind: "solution", label: "Guía urbana y territorial", topic: "gobierno", featured: true, keywords: ["catastro municipal", "catastro urbano", "catastro multifinalitario", "desarrollo urbano", "planificación urbana", "ordenamiento territorial", "acondicionamiento territorial", "PDU", "PDM", "PAT", "zonificación", "uso de suelo", "suelo urbano", "expansión urbana", "vivienda", "SIG", "geoespacial", "municipalidad", "gobierno regional", ] },
  { id: "guide:social-policy-data", title: "Análisis de datos para políticas y programas sociales", description: "Guía para diagnosticar necesidades, focalización, acceso, prestación, articulación y resultados de intervenciones sociales.", href: "/analisis-datos-politicas-sociales", kind: "solution", label: "Guía sectorial", topic: "gobierno", featured: true, keywords: ["políticas sociales", "programas sociales", "desarrollo social", "inclusión social", "población vulnerable", "pobreza", "focalización", "SISFOH", "GeoSISFOH", "MIDIS", "cobertura efectiva", "brecha de atención", "primera infancia", "adulto mayor", "discapacidad", "línea de base", "evaluación de programas", "municipalidad", "gobierno regional", ] },
  { id: "guide:territorial-health-data", title: "Análisis de datos para salud territorial", description: "Guía para diagnosticar necesidades, acceso, capacidad, vigilancia, calidad y resultados de intervenciones y servicios de salud.", href: "/analisis-datos-salud-territorial", kind: "solution", label: "Guía sectorial", topic: "gobierno", featured: true, keywords: ["salud pública", "salud territorial", "análisis de situación de salud", "sala de situación", "REUNIS", "HIS MINSA", "SUSALUD", "RENIPRESS", "IPRESS", "red de salud", "vigilancia epidemiológica", "acceso a salud", "calidad de atención", "experiencia del paciente", "evaluación de programas de salud", "gobierno regional", "DIRESA", "GERESA", ] },
  { id: "guide:territorial-education-data", title: "Análisis de datos para educación territorial", description: "Guía para diagnosticar acceso, asistencia, trayectorias, aprendizajes, condiciones del servicio e intervenciones educativas.", href: "/analisis-datos-educacion-territorial", kind: "solution", label: "Guía sectorial", topic: "gobierno", featured: true, keywords: ["educación", "educación territorial", "aprendizaje", "matrícula", "asistencia", "abandono escolar", "trayectoria educativa", "ESCALE", "Censo Educativo", "ENLA", "UMC", "UGEL", "DRE", "GRE", "infraestructura educativa", "conectividad", "brechas educativas", "evaluación educativa", "gobierno regional", "municipalidad", ] },
  { id: "guide:public-investment-data", title: "Análisis de inversión pública, presupuesto y proyectos", description: "Guía para priorizar y seguir carteras con avance financiero, físico, contractual, riesgos, hitos y preparación operativa.", href: "/analisis-inversion-publica-proyectos", kind: "solution", label: "Guía sectorial", topic: "gobierno", featured: true, keywords: ["inversión pública", "proyectos de inversión", "obras públicas", "cartera de proyectos", "ejecución presupuestal", "PIA", "PIM", "devengado", "avance físico", "Invierte.pe", "SSI", "SIAF", "SEACE", "InfObras", "OPMI", "UEI", "UF", "restricciones", "municipalidad", "gobierno regional", ] },
  { id: "guide:public-procurement-data", title: "Análisis de contrataciones públicas y proveedores", description: "Guía para analizar demanda, procedimientos, competencia, proveedores, plazos, contratos y oportunidades del mercado público.", href: "/analisis-contrataciones-publicas-proveedores", kind: "solution", label: "Guía de compras públicas", topic: "gobierno", featured: true, keywords: ["contrataciones públicas", "compras públicas", "proveedores del Estado", "mercado público", "SEACE", "OECE", "OSCE", "RNP", "Perú Compras", "procedimientos de selección", "estudio de mercado", "competencia", "concurrencia", "ejecución contractual", "oportunidades de negocio", "abastecimiento", "municipalidad", "gobierno regional", "empresa", ] },
  { id: "evidence:samples", title: "Muestras de entregables", description: "Nueve arquitecturas de entregables para examinar cómo NOAM estructura un encargo.", href: "/muestras", kind: "evidence", label: "Muestras", topic: "gobierno", keywords: ["informe", "dashboard", "entregable", "ejemplo", "diagnóstico de servicio público", "desempeño de servicios"] },
  { id: "editorial:brief", title: "Newsletter de Noam", description: "Consulta las notas y herramientas que enviamos a nuestros lectores.", href: "/brief", kind: "evidence", label: "Archivo editorial", topic: "gobierno", featured: true, keywords: ["brief", "boletín", "análisis", "decisiones"] },
  { id: "editorial:newsletter", title: "Sé parte de nuestra comunidad", description: "Recibe un análisis y una herramienta por correo, como máximo una vez por semana.", href: "/newsletter", kind: "evidence", label: "Suscripción", topic: "gobierno", keywords: ["newsletter", "boletín", "suscripción", "email"] }
];

function topicForSolution(serviceSlug: string, market: string): SearchEntry["topic"] {
  if (serviceSlug.includes("ia-")) return "ia";
  if (market === "Empresas") return "inversion";
  return "gobierno";
}

function topicForProduct(href: string): SearchEntry["topic"] {
  if (href.includes("ai-governance")) return "ia";
  if (href.includes("inversion") || href.includes("mapa")) return "inversion";
  return "gobierno";
}

function topicForResource(productSlug?: string): SearchEntry["topic"] {
  if (productSlug === "ai-governance-lab") return "ia";
  if (productSlug?.includes("mapa") || productSlug === "dataperu" || productSlug?.includes("inversion")) return "inversion";
  return "gobierno";
}

function aliasesForSolution(serviceSlug: string) {
  if (serviceSlug === "ia-transformacion-gestion") {
    return ["automatización", "asistentes", "documentos", "procesos repetitivos", "inteligencia artificial"];
  }
  if (serviceSlug === "observatorios-sistemas-decision") {
    return ["dashboard", "tablero", "monitoreo", "seguimiento", "alertas"];
  }
  if (serviceSlug === "estudios-diagnosticos-evaluacion") {
    return ["consultoría", "línea de base", "encuesta", "evaluación", "investigación"];
  }
  return [];
}

export async function getSearchIndex({ repositoryOnly = false } = {}): Promise<SearchEntry[]> {
  const [insights, indicators, toolkits, services, cases, managedProducts, managedResources] = await Promise.all([
    getAllContent("insights"),
    getAllContent("indicators"),
    getAllContent("toolkits"),
    getAllContent("services"),
    getAllContent("cases"),
    repositoryOnly ? platformCatalog : getManagedPlatformCatalog(),
    repositoryOnly ? platformResourceCatalog : getManagedPlatformResources()
  ]);

  const contentEntries: SearchEntry[] = [...insights, ...indicators, ...toolkits, ...services, ...cases].map((item) => ({
    id: `${item.type}:${item.slug}`,
    title: item.title,
    description: item.description,
    href: item.url,
    kind: item.type === "services" ? "solution" : "evidence",
    label: item.type === "insights" ? "Estudio" : item.type === "indicators" ? "Indicador" : item.type === "toolkits" ? "Guía" : item.type === "services" ? "Capacidad" : "Caso",
    topic: item.topic,
    date: item.date,
    featured: item.featured,
    keywords: [...item.tags, item.outcome ?? "", item.client ?? "", item.engagement ?? "", item.period ?? ""]
  }));

  const solutionEntries: SearchEntry[] = solutions.map((solution) => ({
    id: `solution:${solution.slug}`,
    title: solution.title,
    description: `${solution.promise} ${solution.description}`,
    href: `/solutions/${solution.slug}`,
    kind: "solution",
    label: "Solución",
    topic: topicForSolution(solution.serviceSlug, solution.market),
    featured: true,
    keywords: [solution.market, solution.duration, ...aliasesForSolution(solution.serviceSlug), ...solution.situations, ...solution.outcomes, ...solution.deliverables]
  }));

  const productEntries: SearchEntry[] = managedProducts.map((product) => ({
    id: `catalog:${product.slug}`,
    title: product.name,
    description: `${product.description} ${product.outcome}`,
    href: product.href,
    kind: "product",
    label: product.category === "dashboard" ? "Dashboard" : product.category === "viewer" ? "Visor" : product.category === "demo" ? "Herramienta" : "Producto",
    topic: topicForProduct(product.href),
    featured: product.status === "live",
    keywords: [...product.audience, ...product.features, ...product.deliverables]
  }));

  const resourceEntries: SearchEntry[] = managedResources.map((resource) => ({
    id: `resource:${resource.slug}`,
    title: resource.title,
    description: resource.description,
    href: resource.url,
    kind: "evidence",
    label: resource.kind === "dataset" ? "Dataset" : resource.kind === "methodology" ? "Metodología" : resource.kind === "template" ? "Plantilla" : resource.kind === "explorer" ? "Explorador" : resource.kind === "report" ? "Informe" : "Guía",
    topic: topicForResource(resource.productSlug),
    keywords: [resource.sourceLabel ?? "", resource.period ?? "", resource.format ?? "", resource.productSlug ?? ""]
  }));

  const sectorEntries: SearchEntry[] = sectorPractices.map((practice) => ({
    id: `sector:${practice.market}:${practice.slug}`,
    title: practice.title,
    description: `${practice.promise} ${practice.description}`,
    href: `/sectors/${practice.market === "public" ? "public-sector" : "companies"}/${practice.slug}`,
    kind: "sector",
    label: practice.market === "public" ? "Sector público" : "Industria",
    topic: practice.market === "public" ? "gobierno" : "inversion",
    keywords: [practice.eyebrow, ...practice.decisions, ...practice.outcomes, ...practice.deliverables]
  }));

  const briefEntries: SearchEntry[] = briefEditions.map((edition) => ({
    id: `brief:${edition.slug}`,
    title: edition.title,
    description: edition.description,
    href: `/brief/${edition.slug}`,
    kind: "evidence",
    label: `Boletín ${edition.issue}`,
    topic: edition.topic,
    date: edition.date,
    featured: true,
    keywords: ["brief NOAM", ...edition.signals.flatMap((signal) => [signal.label, signal.title]), ...edition.actions.map((action) => action.title)]
  }));

  const { departmentEntries, municipalityEntries } = buildTerritorySearchEntries(municipalities, departmentProfiles, peruTerritories);
  const researchByCode = new Map(departmentResearch.map((research) => [research.code, research]));
  for (const entry of departmentEntries) {
    const research = researchByCode.get(entry.href.slice(-2));
    if (research) entry.keywords.push(...research.problems.map((problem) => problem.title), ...research.opportunities.map((opportunity) => opportunity.title));
  }

  const thematicEntries: SearchEntry[] = [
    ...analysisLibrary.map((entry): SearchEntry => ({
      id: `analysis:${entry.slug}`, href: `/analisis/${entry.slug}`, title: entry.title,
      description: entry.description, kind: "evidence", label: "Análisis", topic: "gobierno", featured: true,
      keywords: [entry.headline, entry.category, entry.source, entry.period, ...entry.questions, ...entry.findings]
    })),
    ...deliverableSamples.map((entry): SearchEntry => ({
      id: `sample:${entry.slug}`, href: `/muestras/${entry.slug}`, title: entry.title,
      description: entry.promise, kind: "evidence", label: "Ejemplo de entregable",
      keywords: [...entry.deliverables, ...entry.questions, entry.eyebrow]
    })),
    ...sectorTopics.map((entry): SearchEntry => ({
      id: `dataperu:topic:${entry.slug}`, href: `/dataperu/temas/${entry.slug}`, title: entry.title,
      description: entry.description, kind: "product", label: "Indicadores de DataPerú", topic: "gobierno",
      keywords: [...entry.decisionQuestions, entry.question, entry.shortTitle]
    })),
    ...planometroParties.map((party): SearchEntry => ({
      id: `planometro:party:${party.slug}`, href: `/electoral/planometro-2026/organizaciones/${party.slug}`, title: party.name,
      description: "Propuestas y ejes del plan de gobierno 2026.", kind: "product", label: "Planómetro", topic: "gobierno",
      keywords: ["plan de gobierno", "partido", ...party.topAxes.map((axis) => axis.label)]
    })),
    ...planometroAxes.map((axis): SearchEntry => ({
      id: `planometro:axis:${axis.key}`, href: `/electoral/planometro-2026/ejes/${axis.key}`, title: axis.label,
      description: "Compara propuestas de los planes de gobierno para este eje.", kind: "product", label: "Planómetro", topic: "gobierno",
      keywords: ["plan de gobierno", "propuestas", axis.key]
    }))
  ];

  const unique = new Map<string, SearchEntry>();
  for (const entry of [...curatedEntries, ...briefEntries, ...contentEntries, ...resourceEntries, ...solutionEntries, ...thematicEntries, ...productEntries, ...sectorEntries, ...departmentEntries, ...municipalityEntries, ...publicSearchPages, ...localizedEntries]) {
    if (!unique.has(entry.href)) unique.set(entry.href, entry);
  }
  return [...unique.values()];
}

export async function searchSite(filters: SearchFilters) {
  return searchEntries(await getSearchIndex(), filters);
}
