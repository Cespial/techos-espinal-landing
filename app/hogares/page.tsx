import type { Metadata } from "next";
import { FAQ_ITEMS, SITE_URL } from "@/lib/conversion";
import { OWNER } from "@/lib/owner";
import { STILLS } from "@/lib/media";
import SiteHeader from "@/components/local/SiteHeader";
import SiteFooter from "@/components/local/SiteFooter";
import ServiceCards from "@/components/local/ServiceCards";
import SolutionLinks from "@/components/local/SolutionLinks";
import ProcessSteps from "@/components/local/ProcessSteps";
import TrustSignals from "@/components/local/TrustSignals";
import LocalLinks from "@/components/local/LocalLinks";
import FaqSection from "@/components/local/FaqSection";
import WhatsAppComposer from "@/components/local/WhatsAppComposer";
import MobileStickyBar from "@/components/local/MobileStickyBar";
import WaButton from "@/components/local/WaButton";
import CallButton from "@/components/local/CallButton";
import JsonLd from "@/components/local/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { Hero } from "@/components/v6/primitives";

const TITLE = "Techos, pintura y plomería a domicilio en Medellín";
const DESCRIPTION =
  "Reparamos techos, pintamos y arreglamos la plomería de tu casa o negocio en Medellín y Valle de Aburrá. Equipo de Henrry Espinal: visita gratis, precio por escrito y garantía firmada. Escríbenos por WhatsApp.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/hogares` },
  openGraph: { type: "website", locale: "es_CO", siteName: "Espinal Servicios", title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/hogares`, images: [{ url: "/og/og-portada-v2.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "Espinal Servicios: cubiertas y mantenimiento en Medellín y el Valle de Aburrá" }] },
};

export default function HogaresPage() {
  return (
    <>
      <SiteHeader pageType="hogares" overHero />
      <main id="main-content">
        <Hero
          size="short"
          wide
          image={STILLS.cubiertaTeja}
          crumbs={[{ href: "/", label: "Inicio" }, { label: "Hogares" }]}
          eyebrow="Para tu casa"
          title={<>Reparación de techos, pintura y plomería a domicilio en Medellín y el <em>Valle de Aburrá</em></>}
          lead={`Somos el equipo de ${OWNER.name}. Vamos a tu casa para cotizar sin costo y te damos el precio por escrito antes de empezar.`}
          actions={
            <>
              <WaButton source="hero" pageType="hogares" label="Escríbenos por WhatsApp" variant="pill" size="lg" />
              <CallButton source="hero" pageType="hogares" variant="pill" size="lg" />
            </>
          }
        />
        <ServiceCards pageType="hogares" />
        <SolutionLinks heading="Encuentra la solución que necesitas" />
        <ProcessSteps pageType="hogares" />
        <TrustSignals />
        <LocalLinks tone="slate" />
        <FaqSection items={FAQ_ITEMS} />
        <WhatsAppComposer pageType="hogares" />
      </main>
      <SiteFooter />
      <MobileStickyBar pageType="hogares" />
      <JsonLd data={buildBreadcrumbSchema([{ name: "Inicio", href: "/" }, { name: "Hogares", href: "/hogares" }])} />
    </>
  );
}
