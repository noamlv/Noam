import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { NoamNavigator } from "@/components/assistant/noam-navigator";
import { SiteAnalytics } from "@/components/analytics/site-analytics";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { DocumentLanguage } from "@/components/layout/document-language";
import { JsonLd } from "@/components/seo/json-ld";
import { organizationJsonLd, personJsonLd, websiteJsonLd } from "@/lib/seo";
import { runtimeCapabilities } from "@/lib/runtime-capabilities";
import { siteConfig } from "@/lib/site-config";
import { homeAlternates } from "@/lib/site-languages";
import brand from "@/tokens/brand-tokens.json";
import "@/app/globals.css";
import "@/tokens/brand.css";

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

export const metadata: Metadata = {
  applicationName: "Noam",
  creator: "Noam",
  publisher: "Noam",
  category: "consulting",
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Soluciones para decidir mejor | Noam",
    template: "%s | Noam"
  },
  description: siteConfig.description,
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.svg", sizes: "any", type: "image/svg+xml" }
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }]
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false
  },
  alternates: {
    canonical: "/",
    languages: homeAlternates,
    types: {
      "application/rss+xml": [
        { url: "/insights/rss.xml", title: "NOAM Insights" },
        { url: "/brief/rss.xml", title: "Newsletter de Noam" }
      ]
    }
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "es_PE",
    url: siteConfig.url,
    title: "Soluciones para decidir mejor | Noam",
    description: siteConfig.description,
    images: [
      {
        url: "/og-default.png?v=continua",
        width: 1200,
        height: 630,
        alt: "Noam"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Soluciones para decidir mejor | Noam",
    description: siteConfig.description,
    images: ["/og-default.png?v=continua"]
  },
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } } : {})
  }
};

export const viewport: Viewport = {
  themeColor: brand.colors.white,
  colorScheme: "light"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <DocumentLanguage>
      <body className={`${sans.variable} font-sans antialiased`}>
        {runtimeCapabilities.analytics ? <SiteAnalytics /> : null}
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={personJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <div className="relative flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter measurement={runtimeCapabilities.analytics} />
          <NoamNavigator />
        </div>
      </body>
    </DocumentLanguage>
  );
}
