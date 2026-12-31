export const siteConfig = {
  name: "Noam",
  legalName: "NOAM.PE",
  description:
    "Consultora de inteligencia pública y territorial. Estudios, sistemas de decisión e IA para gobiernos, empresas y organizaciones.",
  url: "https://noam.pe",
  locale: "es",
  email: "contacto@noam.pe",
  phone: "+51 996 358 492",
  phoneE164: "+51996358492",
  whatsappNumber: "51996358492",
  social: {
    linkedin: "https://www.linkedin.com/in/noamlv",
    github: "https://github.com/noamlv"
  },
  nav: [
    { href: "/", label: "Inicio", labelEn: "Home", hrefEn: "/en" },
    { href: "/services", label: "Servicios", labelEn: "Services", hrefEn: "/en#services" },
    { href: "/sectors", label: "Sectores", labelEn: "Sectors", hrefEn: "/en#sectors" },
    { href: "/dataperu", label: "DataPerú", labelEn: "DataPerú", hrefEn: "/en#topics" },
    { href: "/electoral", label: "Electoral", labelEn: "Elections", hrefEn: "/en#elections" },
    { href: "/evidence", label: "Evidencia", labelEn: "Evidence", hrefEn: "/en#evidence" },
    { href: "/cursos", label: "Cursos", labelEn: "Courses", hrefEn: "/en#courses" },
    { href: "/about", label: "Nosotros", labelEn: "About us", hrefEn: "/en#about" }
  ]
} as const;

export const topicLabels = {
  gobierno: "Gobierno",
  inversion: "Inversión",
  ia: "IA"
} as const;
