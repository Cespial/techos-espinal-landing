import type { Metadata } from "next";
import { SITE_URL, COMPANY_NAME } from "@/lib/conversion";
import { BUSINESS_ID } from "@/lib/business";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { CONTRATO_MARCO, CUBIERTA_SERVICES, EMPRESA_SEGMENTS, FAQ_EMPRESAS, PROCESS_B2B } from "@/lib/b2b";
import { STILLS } from "@/lib/media";
import SiteHeader from "@/components/local/SiteHeader";
import SiteFooter from "@/components/local/SiteFooter";
import MobileStickyBar from "@/components/local/MobileStickyBar";
import JsonLd from "@/components/local/JsonLd";
import { Band, Button, Cards, Faq, Hero, Rows, SectionHead, Split, Timeline } from "@/components/v6/primitives";
import CloseForm from "@/components/v6/CloseForm";

const TITLE = "Mantenimiento de cubiertas para empresas en Medellín";
const DESCRIPTION =
  "Cubiertas, canoas, impermeabilización, pintura y plomería para bodegas, locales, colegios y clínicas en Medellín y el Valle de Aburrá. Por proyecto o con contrato marco, con informe de cada visita.";
const URL = `${SITE_URL}/empresas`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { type: "website", locale: "es_CO", siteName: COMPANY_NAME, title: `${TITLE} | ${COMPANY_NAME}`, description: DESCRIPTION, url: URL, images: [{ url: "/og/og-portada-v2.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "Espinal Servicios: cubiertas y mantenimiento en Medellín y el Valle de Aburrá" }] },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${URL}#service`,
  name: "Mantenimiento de cubiertas para empresas e instituciones",
  serviceType: "Mantenimiento locativo y de cubiertas para empresas",
  description: DESCRIPTION,
  url: URL,
  provider: { "@id": BUSINESS_ID },
  areaServed: { "@type": "AdministrativeArea", name: "Valle de Aburrá, Antioquia" },
  audience: { "@type": "BusinessAudience", audienceType: "Empresas, comercios e instituciones" },
};
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_EMPRESAS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
};

export default function EmpresasPage() {
  return (
    <>
      <SiteHeader pageType="b2b" overHero />
      <main id="main-content">
        <Hero
          size="short"
          image={STILLS.empresas}
          crumbs={[{ href: "/", label: "Inicio" }, { label: "Empresas" }]}
          eyebrow="Empresas e instituciones"
          title={<>Mantenimiento que <em>no frena</em> tu operación.</>}
          lead="Cubiertas, canoas, pintura y plomería para bodegas, locales e instituciones. Por proyecto o con un contrato marco que te quita el problema de encima."
          actions={
            <>
              <Button href="#solicitud">Solicitar visita técnica</Button>
              <Button href="#contrato" variant="ghost">Cómo funciona el contrato marco</Button>
            </>
          }
        />

        <Band tone="light" labelledBy="h-sectores">
          <SectionHead id="h-sectores" eyebrow="A quién atendemos" title={<>Cada sede tiene <em>su propia cubierta</em>.</>} lead="El tipo de techo y el horario de la operación definen cómo se planea cada trabajo." />
          <Cards items={[...EMPRESA_SEGMENTS]} cols={4} />
        </Band>

        <Band id="contrato" labelledBy="h-contrato">
          <Split media={STILLS.impermeabilizacion} caption="Imagen de referencia">
            <p className="v-eyebrow">Contrato marco</p>
            <h2 id="h-contrato" className="v-d2">Un acuerdo, y cada solicitud <em>ya tiene precio</em>.</h2>
            <p className="v-lead" style={{ marginTop: "1.25rem" }}>En lugar de pedir tres cotizaciones cada vez que aparece una gotera, pactamos el alcance y las tarifas una sola vez.</p>
            <ul className="v-checks">
              {CONTRATO_MARCO.map((item) => (
                <li key={item.strong}><span><strong>{item.strong}</strong> {item.text}</span></li>
              ))}
            </ul>
          </Split>
        </Band>

        <Band tone="paper" labelledBy="h-proceso">
          <SectionHead id="h-proceso" align="center" eyebrow="Cómo trabajamos" title={<>De la visita técnica al <em>acta de entrega</em>.</>} />
          <Timeline phases={[...PROCESS_B2B]} />
        </Band>

        <Band labelledBy="h-servicios">
          <SectionHead id="h-servicios" eyebrow="Servicios" title={<>Lo que cubre <em>el contrato</em>.</>} />
          <Rows items={[...CUBIERTA_SERVICES]} />
        </Band>

        <Band tone="paper" labelledBy="h-faq">
          <SectionHead id="h-faq" eyebrow="Preguntas frecuentes" title="Lo que suelen preguntar las áreas de mantenimiento" />
          <Faq items={FAQ_EMPRESAS} />
        </Band>

        <CloseForm pageType="b2b" audience="empresa" eyebrow="Solicitar visita técnica" title={<>Cuéntanos de <em>tu sede</em>.</>} lead="Con el tipo de cubierta y la ubicación coordinamos la visita técnica en horario laboral." />
      </main>
      <SiteFooter />
      <MobileStickyBar pageType="b2b" />
      <JsonLd data={schema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={buildBreadcrumbSchema([{ name: "Inicio", href: "/" }, { name: "Empresas", href: "/empresas" }])} />
    </>
  );
}
