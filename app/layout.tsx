import type { Metadata, Viewport } from "next";
import { BRAND } from "@/lib/brand";
import { Manrope } from "next/font/google";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import MicrosoftClarity from "@/components/analytics/MicrosoftClarity";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE_URL, COMPANY_NAME } from "@/lib/conversion";
import { buildOrganizationNode, buildPersonNode, WEBSITE_ID, ORGANIZATION_ID } from "@/lib/business";

const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
import "./globals.css";
import "./v6.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      ...[16, 20, 24, 32, 48, 96].map((size) => ({
        url: `/favicon-${size}.png`, type: "image/png", sizes: `${size}x${size}`,
      })),
      { url: "/icon.svg", type: "image/svg+xml", sizes: "any" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  title: {
    default: "Cubiertas y mantenimiento para edificios y empresas en Medellín | Espinal Servicios",
    template: "%s | Espinal Servicios",
  },
  description:
    "Mantenimiento de cubiertas, impermeabilización, canoas y trabajo en alturas para copropiedades, empresas y hogares en Medellín y el Valle de Aburrá. Inspección con informe fotográfico y cotización por escrito.",
  keywords: [
    "mantenimiento de cubiertas Medellín",
    "mantenimiento para copropiedades",
    "techos y cubiertas Medellín",
    "pintura y acabados Valle de Aburrá",
    "plomería Antioquia",
    "espinal servicios",
  ],
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: SITE_URL,
    siteName: "Espinal Servicios",
    title: "Cubiertas y mantenimiento para edificios y empresas en Medellín | Espinal Servicios",
    description:
      "Cubiertas, impermeabilización y mantenimiento para copropiedades, empresas y hogares. Equipo de Henrry Espinal, Medellín y Valle de Aburrá.",
    images: [
      {
        url: "/og/og-portada-v2.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Espinal Servicios: cubiertas y mantenimiento en Medellín y el Valle de Aburrá",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cubiertas y mantenimiento para edificios y empresas en Medellín | Espinal Servicios",
    description:
      "Cubiertas, impermeabilización y mantenimiento para copropiedades, empresas y hogares. Equipo de Henrry Espinal, Medellín y Valle de Aburrá.",
    images: ["/og/og-portada-v2.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  // Etiqueta de Search Console (respaldo del registro TXT en el DNS de Vercel).
  verification: GOOGLE_SITE_VERIFICATION ? { google: GOOGLE_SITE_VERIFICATION } : undefined,
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      "es-CO": SITE_URL,
      "x-default": SITE_URL,
    },
  },
};

export const viewport: Viewport = {
  themeColor: BRAND,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CO" className={manrope.variable}>
      <head>
        <meta name="geo.region" content="CO-ANT" />
        <meta name="geo.placename" content="Medellín" />
        <link rel="dns-prefetch" href="https://wa.me" />
        <link rel="preconnect" href="https://wa.me" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": WEBSITE_ID,
              name: COMPANY_NAME,
              url: SITE_URL,
              inLanguage: "es-CO",
              publisher: { "@id": ORGANIZATION_ID },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              ...buildOrganizationNode(),
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              ...buildPersonNode(),
            }),
          }}
        />
      </head>
      <body className="bg-background text-foreground antialiased">
        <a href="#main-content" className="skip-link">
          Saltar al contenido principal
        </a>

        {children}
        <GoogleAnalytics />
        <MicrosoftClarity />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
