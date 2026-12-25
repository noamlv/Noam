import type { MetadataRoute } from "next";
import brand from "@/tokens/brand-tokens.json";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NOAM · Inteligencia pública y territorial",
    short_name: "NOAM",
    description: "Estudios, sistemas de decisión e inteligencia artificial para gobiernos, empresas y organizaciones.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: brand.colors.white,
    theme_color: brand.colors.ink,
    lang: "es-PE",
    categories: ["business", "productivity", "education"],
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any"
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any"
      }
    ]
  };
}
