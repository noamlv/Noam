import "server-only";
import spanish from "@/content/i18n/es.json";
import english from "@/content/i18n/en.json";
import quechua from "@/content/i18n/qu.json";
import french from "@/content/i18n/fr.json";
import chinese from "@/content/i18n/zh-Hans.json";
import korean from "@/content/i18n/ko.json";
import constants from "@/content/i18n/constantes.json";

const approved = { es: spanish, en: english, qu: quechua, fr: french, "zh-Hans": chinese, ko: korean };

export function siteCatalog(language: string) {
  if (!Object.hasOwn(approved, language)) throw new Error("Missing approved catalog: " + language);
  return { ...constants, ...approved[language as keyof typeof approved] };
}

export type Catalog = ReturnType<typeof siteCatalog>;

export function catalogPages(t: Catalog) {
  return {
    services: { title: t.s1, description: t.s2, keywords: [t.n1, t.h74, t.h76, t.h78] },
    about: { title: t.a1, description: t.a2, keywords: [t.n7, t.a23, t.a40, t.a45] },
    products: { title: t.p1, description: t.p2, keywords: [t.n12, t.n13, t.p7, t.p12, t.p17, t.p22, t.p33, t.p62] },
    evidence: { title: t.e1, description: t.e2, keywords: [t.n5, t.e0, t.e74, t.e78, t.e82] },
    contact: { title: t.a54, description: t.c2, keywords: [t.n17, t.c0, t.c11] },
    privacy: { title: t.v1, description: t.v5, keywords: [t.n25, t.b1, t.v32] }
  };
}
