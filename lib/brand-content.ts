export type ServiceLine = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  promise: string;
  inquiry: { interest: string; label: string };
  description: string;
  outcomes: string[];
  deliverables: string[];
  timeline: string;
  image: string;
  imageAlt: string;
};

export const serviceLines: ServiceLine[] = [
  {
    slug: "estudios-diagnosticos-evaluacion",
    number: "01",
    title: "Estudios, diagnósticos y evaluación",
    shortTitle: "Entender y priorizar",
    promise: "Identifica a quién no llega un programa y qué cambios conviene probar.",
    inquiry: { interest: "cotizar-estudio", label: "Cotizar un estudio" },
    description:
      "Combinamos registros, encuestas y entrevistas para comparar la situación inicial con los resultados de tu programa.",
    outcomes: [
      "Diferencias entre los grupos atendidos",
      "Barreras de acceso al servicio",
      "Recomendaciones para ajustar el programa"
    ],
    deliverables: [
      "Diagnóstico con prioridades por territorio",
      "Línea de base con indicadores de seguimiento",
      "Evaluación con recomendaciones y plan de trabajo",
      "Encuesta o estudio de opinión"
    ],
    timeline: "Desde 3 semanas",
    image: "/images/noam-field-research.jpg",
    imageAlt: "Equipo de investigación conversando con residentes durante trabajo de campo en una ciudad peruana"
  },
  {
    slug: "observatorios-sistemas-decision",
    number: "02",
    title: "Observatorios y sistemas de decisión",
    shortTitle: "Monitorear y actuar",
    promise: "Compara el gasto y el avance de tus proyectos en un solo tablero.",
    inquiry: { interest: "demo-observatorio", label: "Solicitar una demostración" },
    description:
      "Integramos tus registros con datos públicos y acordamos con tu equipo qué cambios deben generar una alerta.",
    outcomes: [
      "Proyectos con retrasos o gastos por revisar",
      "Diferencias de cobertura entre zonas",
      "Compromisos pendientes de cada área"
    ],
    deliverables: [
      "Tablero de indicadores y alertas",
      "Mapa interactivo de proyectos o servicios",
      "Reportes para las reuniones de seguimiento",
      "Guía para actualizar y verificar los datos"
    ],
    timeline: "Desde 4 semanas",
    image: "/images/noam-decision-room.jpg",
    imageAlt: "Equipo directivo revisando un mapa e indicadores de gestión en una sala de reuniones"
  },
  {
    slug: "ia-transformacion-gestion",
    number: "03",
    title: "IA y transformación de la gestión",
    shortTitle: "Mejorar procesos",
    promise: "Prueba qué tareas puedes automatizar sin perder la revisión humana.",
    inquiry: { interest: "piloto-ia", label: "Consultar por un piloto de IA" },
    description:
      "Elegimos una tarea, como clasificar expedientes. Comparamos tiempos y errores con el proceso actual antes de recomendar una inversión.",
    outcomes: [
      "Tareas en las que la IA resulta útil",
      "Errores que requieren revisión humana",
      "Criterios para ampliar o descartar el piloto"
    ],
    deliverables: [
      "Piloto aplicado a un proceso de tu equipo",
      "Protocolo de revisión y manejo de datos",
      "Informe de resultados y próximos pasos"
    ],
    timeline: "Desde 3 semanas",
    image: "/images/noam-ai-oversight.jpg",
    imageAlt: "Especialistas revisando documentos y un flujo digital con supervisión humana"
  }
];

export const clientSegments = [
  {
    slug: "municipalidades",
    label: "Municipalidades",
    type: "Sector público",
    description: "Estudios y herramientas para que municipios distritales y provinciales elijan prioridades y sigan sus resultados con recursos limitados.",
    needs: ["Perfil del municipio", "Lista de prioridades", "Seguimiento de inversión", "Tablero de servicios"]
  },
  {
    slug: "gobiernos-regionales",
    label: "Gobiernos regionales",
    type: "Sector público",
    description: "Datos y análisis para coordinar políticas, inversiones y servicios entre provincias, sectores y unidades ejecutoras.",
    needs: ["Diagnóstico regional", "Observatorio de gestión", "Evaluación de programas", "Alertas territoriales"]
  },
  {
    slug: "gobierno-nacional",
    label: "Gobierno nacional",
    type: "Sector público",
    description: "Sistemas y estudios para revisar cómo se implementan los programas y qué resultados tienen en distintas zonas del país.",
    needs: ["Seguimiento nacional", "Evaluación de programas", "Análisis por territorio", "Reglas y supervisión de IA"]
  },
  {
    slug: "empresas",
    label: "Empresas",
    type: "Sector privado",
    description: "Estudios de mercados, instituciones y zonas de operación para planear una expansión, evaluar inversiones y gestionar riesgos y relaciones locales.",
    needs: ["Análisis del territorio", "Estudios de mercado", "Riesgo institucional", "Tableros para la dirección"]
  },
  {
    slug: "organizaciones",
    label: "Cooperación y organizaciones",
    type: "Cooperación y organizaciones",
    description: "Diseño, seguimiento y evaluación para organizaciones que implementan iniciativas de desarrollo junto al Estado y las comunidades.",
    needs: ["Medición inicial", "Seguimiento de proyectos", "Evaluación de impacto", "Gráficos y mapas públicos"]
  }
] as const;

export const publicAgendas = [
  "Planeamiento, presupuesto e inversión",
  "Desarrollo económico y empleo",
  "Seguridad ciudadana y justicia",
  "Desarrollo social, educación y salud",
  "Infraestructura, movilidad y territorio",
  "Ambiente, riesgos y resiliencia",
  "Servicios públicos y experiencia ciudadana",
  "Modernización, datos y gobierno digital"
];

export const privateAgendas = [
  "Estudio del territorio para la expansión",
  "Estudios de mercado y opinión",
  "Entorno público y regulatorio",
  "Localización y priorización de inversiones",
  "Riesgo social y relacionamiento territorial",
  "Impacto, sostenibilidad y evaluación",
  "Monitoreo ejecutivo y alertas",
  "Datos, automatización e IA aplicada"
];

export const publicInstitutionTypes = [
  {
    slug: "municipalidades-distritales",
    label: "Municipalidades distritales",
    description: "Prioriza los barrios con menor acceso a servicios y define qué puedes atender con tu presupuesto.",
    entry: "Mapa de brechas y lista de inversiones prioritarias"
  },
  {
    slug: "municipalidades-provinciales",
    label: "Municipalidades provinciales",
    description: "Compara las necesidades de tus distritos y coordina las inversiones que benefician a más de uno.",
    entry: "Agenda provincial con proyectos y responsables"
  },
  {
    slug: "gobiernos-regionales",
    label: "Gobiernos regionales",
    description: "Identifica qué proyectos se retrasan y dónde persisten las mayores diferencias de cobertura.",
    entry: "Tablero de inversión y servicios por provincia"
  },
  {
    slug: "entidades-nacionales",
    label: "Entidades y programas nacionales",
    description: "Compara a quiénes llega un programa y qué resultados obtiene en cada región.",
    entry: "Evaluación del programa con recomendaciones por territorio"
  }
] as const;

export const publicManagementAreas = [
  { title: "Planeamiento e inversión", description: "Elegir prioridades, organizar el presupuesto y seguir la ejecución de proyectos." },
  { title: "Desarrollo económico y empleo", description: "Conocer la actividad productiva, los mercados y las oportunidades de cada territorio." },
  { title: "Desarrollo social", description: "Estudiar las necesidades de la población y su acceso a educación, salud y protección social." },
  { title: "Seguridad y convivencia", description: "Revisar incidentes, percepción de seguridad y riesgos para orientar las respuestas locales." },
  { title: "Territorio y resiliencia", description: "Estudiar la infraestructura, la movilidad y el ambiente para gestionar riesgos y adaptarse a ellos." },
  { title: "Modernización y servicios", description: "Revisar la atención a la ciudadanía y mejorar procesos con datos, automatización e IA bajo supervisión." }
] as const;

export const privateIndustries = [
  {
    slug: "infraestructura-construccion",
    title: "Infraestructura y construcción",
    description: "Compara ubicaciones, obras públicas cercanas y entidades que intervienen en cada proyecto.",
    decisions: ["Priorizar territorios", "Monitorear proyectos", "Anticipar restricciones"]
  },
  {
    slug: "energia-mineria",
    title: "Energía, minería y recursos",
    description: "Ubica comunidades e instituciones de la zona y revisa qué compromisos siguen pendientes.",
    decisions: ["Comprender el entorno", "Seguir riesgos", "Revisar compromisos"]
  },
  {
    slug: "servicios-publicos",
    title: "Servicios públicos y saneamiento",
    description: "Contrasta la cobertura de la red con la experiencia de los usuarios para orientar las mejoras.",
    decisions: ["Diagnosticar cobertura", "Escuchar usuarios", "Seguir desempeño"]
  },
  {
    slug: "comercio-expansion",
    title: "Comercio y expansión territorial",
    description: "Compara demanda, competencia y accesos antes de abrir un local o entrar en otra ciudad.",
    decisions: ["Seleccionar ciudades", "Segmentar mercados", "Validar expansión"]
  },
  {
    slug: "agroindustria",
    title: "Agroindustria y cadenas productivas",
    description: "Identifica dónde se interrumpe el traslado de productos y qué zonas están más expuestas a riesgos climáticos.",
    decisions: ["Mapear cadenas", "Priorizar zonas", "Evaluar riesgos"]
  },
  {
    slug: "desarrollo-impacto",
    title: "Cooperación, fundaciones e impacto",
    description: "Define una línea de base y mide qué cambió para las comunidades que participan en tu programa.",
    decisions: ["Diseñar intervenciones", "Medir resultados", "Comunicar impacto"]
  }
] as const;

export const engagementScales = [
  {
    number: "01",
    title: "Punto de partida",
    duration: "2 a 4 semanas",
    description: "Un diagnóstico rápido, resumen ejecutivo o prototipo para aclarar dudas antes de una inversión mayor."
  },
  {
    number: "02",
    title: "Proyecto aplicado",
    duration: "4 a 12 semanas",
    description: "Un estudio, sistema o piloto con acuerdos sobre qué incluye, qué se entrega, cómo se revisa y cómo se transfiere al equipo."
  },
  {
    number: "03",
    title: "Apoyo continuo",
    duration: "Por ciclos",
    description: "Actualizamos datos, seguimos indicadores y apoyamos al equipo con análisis y mejoras durante la operación."
  }
] as const;

export const deliverySteps = [
  {
    number: "01",
    title: "Definir la decisión",
    description: "Acordamos qué decisión debes tomar, qué necesitas recibir y en qué plazo."
  },
  {
    number: "02",
    title: "Reunir y analizar la información",
    description: "Revisamos tus registros y las fuentes públicas. Si falta información, diseñamos encuestas o entrevistas."
  },
  {
    number: "03",
    title: "Entregar el estudio o la herramienta",
    description: "Presentamos los hallazgos y las opciones de acción en un informe, un mapa o un tablero."
  },
  {
    number: "04",
    title: "Acompañar al equipo",
    description: "Trabajamos con tu equipo en un caso propio para que pueda interpretar los resultados y aplicar las recomendaciones."
  }
];

export const evidencePrinciples = [
  "Citamos las fuentes y el periodo de los datos",
  "Explicamos cómo calculamos cada indicador",
  "Distinguimos los hallazgos de las hipótesis por comprobar",
  "Señalamos qué conclusiones permiten los datos y cuáles no"
];
