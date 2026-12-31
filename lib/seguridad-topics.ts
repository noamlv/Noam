export const securityPath = "/dataperu/seguridad";
export const observatory = "https://observatorio.mininter.gob.pe/content/indicadores";

export const securityTopics = [
  { slug: "denuncias", title: "Denuncias por delito", reports: ["3-7", "3-4"],
    description: "Hurto, robo, estafa y extorsión en cada región, en cifras totales y por habitante." },
  { slug: "victimizacion", title: "Victimización y confianza", reports: ["1-0", "1-1"],
    description: "Qué delitos sufrieron las personas, aunque no los denunciaran, y cuántas confían en la Policía." },
  { slug: "regiones", title: "Seguridad por región", reports: ["0-0", "0-1", "2-1"],
    description: "Compara la presencia policial y el presupuesto de seguridad con las denuncias por habitante." },
  { slug: "incidencia", title: "Incidencia delictiva", reports: ["3-6"],
    description: "Cómo varían las denuncias según el año, el mes, el día de la semana y la hora." },
  { slug: "homicidios", title: "Homicidios", reports: ["3-5"],
    description: "Víctimas por mes y uso de armas de fuego o armas blancas." },
  { slug: "violencia", title: "Violencia familiar y feminicidios", reports: ["3-0", "3-2", "3-3"],
    description: "Violencia contra las mujeres y sus familias, modalidades de agresión y tasas regionales." },
  { slug: "desapariciones", title: "Personas desaparecidas", reports: ["2-0"],
    description: "Denuncias de desaparición por región, edad y sexo." },
  { slug: "trata", title: "Trata de personas", reports: ["4-0"],
    description: "Edad y sexo de las víctimas registradas en el Perú." },
  { slug: "delitos-informaticos", title: "Delitos informáticos", reports: ["3-1"],
    description: "Qué denuncias admite la Central Única y por qué canales las recibe." },
  { slug: "presupuesto", title: "Presupuesto municipal", reports: ["5-0", "5-1"],
    description: "Cuánto destinan los municipios a seguridad ciudadana y cuánto gastan en patrullaje." },
  { slug: "policia", title: "Personal y recursos policiales", reports: ["6-3", "6-4", "6-2", "6-0"],
    description: "Policías por habitante, vehículos en servicio y condiciones de las comisarías." },
  { slug: "operativos", title: "Operativos policiales", reports: ["6-1"],
    description: "Resultados de las intervenciones de la Policía, detenciones e incautaciones." },
  { slug: "conflictos", title: "Conflictos sociales", reports: ["7-0"],
    description: "Qué actividades originan más demandas y a quiénes se dirigen." }
];
