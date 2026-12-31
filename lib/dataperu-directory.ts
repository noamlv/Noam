import { securityTopics } from "./seguridad-topics";

export const sports = [
  ["medallas", "Medallas internacionales", "oro plata bronce"],
  ["apoyo", "Apoyo al deportista", "pad ipd becas federaciones maratonistas"],
  ["participantes", "Participación por sexo y edad", "mujeres hombres juventud"],
  ["instalaciones", "Instalaciones deportivas", "estadios losas complejos piscinas gimnasios"],
  ["participacion", "Campañas deportivas", "trimestres ipd"],
  ["salud", "Salud deportiva", "atenciones evaluaciones"]
];

export const tools = [
  ["/dataperu/analisis", "Análisis por tema", "Compara indicadores de distintos sectores."],
  [
    "/dataperu/agendas-territoriales",
    "Problemas por departamento",
    "Identifica a quiénes afecta cada problema local."
  ],
  ["/dataperu/municipios", "Perfiles municipales", "Consulta la población y los recursos de tu distrito."],
  [
    "/dataperu/inversiones",
    "Proyectos de inversión",
    "Revisa las obras con mayor presupuesto en cada municipio."
  ]
] as const;

export const catalogue = [
  [
    "Servicios públicos",
    [
      ["/dataperu/educacion", "Educación", "escuelas matricula colegios"],
      ["/dataperu/agua-saneamiento", "Agua y saneamiento", "desague"],
      ["/analisis/residuos-municipales", "Residuos municipales", "basura limpieza"],
      ["/analisis/registro-discapacidad", "Discapacidad y registro", "conadis inclusión"]
    ]
  ],
  [
    "Gestión municipal",
    [
      ["/dataperu/panorama-municipal-2025", "Presupuesto municipal", "gasto ejecucion mef 2025"],
      ["/dataperu/radar", "Radar municipal", "comparar municipios gestión"],
      ["/indicators/ficha-capacidad-municipal", "Datos y metodología", "capacidad municipal fuentes renamu"]
    ]
  ],
  [
    "Territorio",
    [
      ["/analisis/planes-territoriales", "Planes de acondicionamiento territorial", "pat"],
      ["/dataperu/temas", "Temas de gestión", "indicadores municipales riesgos economía ambiente"],
      ["/dataperu/departamentos", "Perfiles departamentales", "atlas regiones"]
    ]
  ]
] as const;

export const securityTools = [
  ["denuncias#datos-3-7", "Cambio por territorio", "extorsión denuncias simulador"],
  ["incidencia#datos-3-6", "Delitos por día y hora", "horario semana delitos patrimoniales"],
  ["victimizacion#datos-1-1", "Víctimas que denuncian", "denuncias encuesta"],
  ["policia#datos-6-2", "Flota policial", "vehículos operativos"],
  ["presupuesto#datos-5-1", "Ejecución del presupuesto", "municipal pp0030 gasto"]
];

export const directory = [
  ...catalogue.flatMap(([, links]) => [...links]),
  ["/dataperu/seguridad", "Seguridad en el Perú", "mininter delitos policial"],
  ["/dataperu/deporte", "Deporte en el Perú", "ipd deportes"],
  ["/analisis/apoyo-deportista", "Apoyo económico del IPD", "pad montos federación"],
  ...tools,
  ["/dataperu/mapa", "Mapa de gestión e inversión", "cartografía atlas"],
  ...securityTools.map(([to, title, words]) => ["/dataperu/seguridad/" + to, title, "seguridad " + words]),
  ...securityTopics.map((t) => ["/dataperu/seguridad/" + t.slug, t.title, "seguridad " + t.description]),
  ...sports.map(([id, title, words]) => ["/dataperu/deporte#" + id, title, "deporte " + words])
];
