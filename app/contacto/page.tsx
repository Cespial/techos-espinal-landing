import type { Metadata } from "next";
import { SITE_URL, COMPANY_NAME } from "@/lib/conversion";
import { buildBreadcrumbSchema } from "@/lib/schema";
import SiteHeader from "@/components/local/SiteHeader";
import SiteFooter from "@/components/local/SiteFooter";
import JsonLd from "@/components/local/JsonLd";
import CloseForm from "@/components/v6/CloseForm";

const TITLE = "Contacto y solicitud de inspección de cubierta";
const DESCRIPTION =
  "Solicita la inspección de la cubierta de tu edificio, empresa o casa en Medellín y el Valle de Aburrá. Respondemos en horario laboral para acordar la visita.";
const URL = `${SITE_URL}/contacto`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { type: "website", locale: "es_CO", siteName: COMPANY_NAME, title: `${TITLE} | ${COMPANY_NAME}`, description: DESCRIPTION, url: URL, images: [{ url: "/og/og-portada-v2.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "Espinal Servicios: cubiertas y mantenimiento en Medellín y el Valle de Aburrá" }] },
};

export default function ContactoPage() {
  return (
    <>
      <SiteHeader pageType="contacto" overHero />
      <main id="main-content">
        <CloseForm as="h1" pageType="contacto" eyebrow="Contacto" title={<>Empecemos por <em>ver la cubierta</em>.</>} lead="Cuéntanos qué edificio, empresa o casa es y qué está pasando. Una persona del equipo te responde en horario laboral." />
      </main>
      <SiteFooter />
      <JsonLd data={buildBreadcrumbSchema([{ name: "Inicio", href: "/" }, { name: "Contacto", href: "/contacto" }])} />
    </>
  );
}
