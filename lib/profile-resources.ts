import { courses } from "@/lib/courses";

export const profilePreviewLimit = 3;

// Both catalogues are curated newest first; updating a deck keeps its place.
export const talks = [
  { title: "Del riesgo a la respuesta estatal", context: "UNODC, Colombia", href: "/unodc/", year: 2026 }
];

export const profileResourceGroups = [
  {
    id: "cursos-y-clases", heading: "Cursos y clases", href: "/cursos", more: "Ver todos los cursos",
    entries: courses.map(({ title, href, program, year }) => ({ title, href, context: program, year }))
  },
  {
    id: "ponencias", heading: "Ponencias", href: "/cv/ponencias", more: "Ver todas las ponencias",
    entries: talks
  }
];
