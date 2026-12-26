export const siteConfig = {
  name: "NOAM",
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
    { href: "/", label: "Inicio", labelEn: "Home" },
    { href: "/services", label: "Servicios", labelEn: "Services" },
    { href: "/sectors", label: "Sectores", labelEn: "Sectors" },
    { href: "/dataperu", label: "DataPerú", labelEn: "DataPerú" },
    { href: "/electoral", label: "Electoral", labelEn: "Elections" },
    { href: "/evidence", label: "Evidencia", labelEn: "Evidence" },
    { href: "/cursos", label: "Cursos", labelEn: "Courses" },
    { href: "/about", label: "Nosotros", labelEn: "About us" }
  ]
} as const;

export const topicLabels = {
  gobierno: "Gobierno",
  inversion: "Inversión",
  ia: "IA"
} as const;
