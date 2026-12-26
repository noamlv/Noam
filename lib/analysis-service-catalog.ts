export type AnalysisServiceEntry = {
  slug: string;
  title: string;
  description: string;
  href: string;
  label: string;
};

export const analysisNeedPaths: AnalysisServiceEntry[] = [
  { slug: "diagnostico", title: "Diagnóstico territorial", description: "Ubica a la población más afectada y decide dónde intervenir primero.", href: "/diagnostico-territorial", label: "Diagnósticos" },
  { slug: "evaluacion", title: "Evaluación de programas", description: "Compara los resultados con la situación inicial y detecta qué ajustar.", href: "/linea-base-evaluacion-impacto", label: "Evaluación" },
  { slug: "encuestas", title: "Encuestas y estudios de opinión", description: "Averigua por qué algunos usuarios no acceden a un servicio o dejan de usarlo.", href: "/encuestas-estudios-opinion", label: "Encuestas" },
  { slug: "sistemas", title: "Tableros de seguimiento", description: "Revisa el presupuesto, los plazos y los avances de cada proyecto.", href: "/observatorios-dashboards-visores", label: "Sistemas" },
  { slug: "ia", title: "Automatización e IA", description: "Mide el tiempo y los errores al clasificar documentos con revisión humana.", href: "/ia-automatizacion-gobiernos-empresas", label: "IA aplicada" },
  { slug: "mercado", title: "Estudios de mercado", description: "Compara demanda, competencia y accesibilidad antes de elegir una ubicación.", href: "/estudios-mercado-inteligencia-territorial", label: "Mercado" }
];

export const sectorAnalysisPaths: AnalysisServiceEntry[] = [
  { slug: "agua-saneamiento", title: "Agua y saneamiento", description: "Identifica los barrios con menos horas de agua y prioriza mejoras en la red.", href: "/analisis-datos-agua-saneamiento", label: "Servicios básicos" },
  { slug: "movilidad-transporte", title: "Movilidad y transporte", description: "Compara rutas, tiempos de viaje y puntos de riesgo vial.", href: "/analisis-datos-movilidad-transporte", label: "Ciudades" },
  { slug: "catastro-desarrollo-urbano", title: "Catastro y desarrollo urbano", description: "Contrasta el catastro con el crecimiento urbano para planificar servicios.", href: "/analisis-catastro-desarrollo-urbano-territorial", label: "Territorio urbano" },
  { slug: "politicas-sociales", title: "Políticas y programas sociales", description: "Detecta qué familias cumplen los requisitos y aún no reciben atención.", href: "/analisis-datos-politicas-sociales", label: "Inclusión" },
  { slug: "salud-territorial", title: "Salud territorial", description: "Localiza poblaciones con dificultades para llegar a un centro de salud.", href: "/analisis-datos-salud-territorial", label: "Salud" },
  { slug: "educacion-territorial", title: "Educación territorial", description: "Identifica las zonas donde más estudiantes interrumpen sus estudios.", href: "/analisis-datos-educacion-territorial", label: "Educación" },
  { slug: "inversion-publica-proyectos", title: "Inversión pública y proyectos", description: "Compara el avance del gasto con las metas y plazos de cada inversión.", href: "/analisis-inversion-publica-proyectos", label: "Inversión pública" },
  { slug: "contrataciones-publicas-proveedores", title: "Contrataciones públicas y proveedores", description: "Revisa la participación de proveedores y la concentración de adjudicaciones.", href: "/analisis-contrataciones-publicas-proveedores", label: "Compras públicas" },
  { slug: "seguridad-ciudadana", title: "Seguridad ciudadana", description: "Compara denuncias y encuestas para orientar la prevención por zona.", href: "/analisis-datos-seguridad-ciudadana", label: "Convivencia" },
  { slug: "residuos", title: "Residuos y limpieza pública", description: "Contrasta rutas, frecuencia y volumen de residuos para ajustar la recolección.", href: "/analisis-datos-residuos-limpieza-publica", label: "Servicios locales" },
  { slug: "riesgo", title: "Gestión del riesgo de desastres", description: "Ubica a la población y los servicios expuestos a inundaciones u otros peligros.", href: "/analisis-datos-gestion-riesgo-desastres", label: "Resiliencia" },
  { slug: "desarrollo-economico", title: "Desarrollo económico local", description: "Compara el empleo y la actividad de las pequeñas empresas por distrito.", href: "/analisis-datos-desarrollo-economico-local", label: "Economía local" },
  { slug: "gestion-ambiental", title: "Gestión ambiental", description: "Relaciona los puntos de contaminación con las medidas de control y seguimiento.", href: "/analisis-datos-gestion-ambiental", label: "Ambiente" }
];

export const publicAnalysisAgenda: AnalysisServiceEntry[] = [
  { slug: "planeamiento-inversion", title: "Planeamiento e inversión", description: "Brechas, prioridades, cartera, presupuesto y seguimiento territorial.", href: "/diagnostico-territorial", label: "Gestión pública" },
  { slug: "programas-politicas", title: "Programas y políticas", description: "Diseño, indicadores, línea de base, implementación, resultados e impacto.", href: "/linea-base-evaluacion-impacto", label: "Evaluación" },
  { slug: "escucha-ciudadana", title: "Ciudadanía y usuarios", description: "Necesidades, percepción, experiencia, satisfacción y participación.", href: "/encuestas-estudios-opinion", label: "Escucha" },
  ...sectorAnalysisPaths,
  { slug: "datos-seguimiento", title: "Datos y seguimiento", description: "Observatorios, tableros, visores, alertas y salas de decisión.", href: "/observatorios-dashboards-visores", label: "Sistemas" },
  { slug: "modernizacion-ia", title: "Modernización e IA", description: "Procesos, documentos, automatización, asistentes y controles responsables.", href: "/ia-automatizacion-gobiernos-empresas", label: "Transformación" }
];
