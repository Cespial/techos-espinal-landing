import type { Metadata } from "next";
import { SITE_URL, COMPANY_NAME } from "@/lib/conversion";
import { BUSINESS_ID } from "@/lib/business";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { BEFORE_CLIMBING, CUBIERTA_SERVICES, FAQ_COPROPIEDADES, INSPECTION_INCLUDES, PLAN_ANUAL, PROCESS_B2B } from "@/lib/b2b";
import { confirmedCredentials } from "@/lib/company";
import { STILLS } from "@/lib/media";
import SiteHeader from "@/components/local/SiteHeader";
import SiteFooter from "@/components/local/SiteFooter";
import MobileStickyBar from "@/components/local/MobileStickyBar";
import JsonLd from "@/components/local/JsonLd";
import { Band, Button, Cards, Faq, Hero, Rows, SectionHead, Split, Timeline } from "@/components/v6/primitives";
import CloseForm from "@/components/v6/CloseForm";

const TITLE = "Mantenimiento de cubiertas para copropiedades en Medellín";
const DESCRIPTION =
  "Inspección de cubierta con informe fotográfico y plan de mantenimiento anual para edificios y conjuntos en Medellín y el Valle de Aburrá. Cotización por escrito para el consejo y la asamblea.";
const URL = `${SITE_URL}/copropiedades`;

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
  name: "Mantenimiento de cubiertas para copropiedades",
  serviceType: "Mantenimiento de cubiertas para propiedad horizontal",
  description: DESCRIPTION,
  url: URL,
  provider: { "@id": BUSINESS_ID },
  areaServed: { "@type": "AdministrativeArea", name: "Valle de Aburrá, Antioquia" },
  audience: { "@type": "BusinessAudience", audienceType: "Administradores y consejos de propiedad horizontal" },
};
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_COPROPIEDADES.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
};

export default function CopropiedadesPage() {
  const credentials = confirmedCredentials();
  return (
    <>
      <SiteHeader pageType="b2b" overHero />
      <main id="main-content">
        <Hero
          size="short"
          image={STILLS.plataforma}
          crumbs={[{ href: "/", label: "Inicio" }, { label: "Copropiedades" }]}
          eyebrow="Propiedad horizontal"
          title={<>La cubierta del edificio, <em>bajo control</em> todo el año.</>}
          lead="Inspeccionamos la cubierta, te entregamos un informe con fotos y proponemos un plan de mantenimiento que el consejo pueda aprobar."
          actions={
            <>
              <Button href="#solicitud">Solicitar inspección</Button>
              <Button href="#plan" variant="ghost">Ver el plan anual</Button>
            </>
          }
        />

        <Band tone="light" labelledBy="h-inspeccion">
          <Split media={STILLS.cubiertaTeja} caption="Imagen de referencia">
            <p className="v-eyebrow">El punto de partida</p>
            <h2 id="h-inspeccion" className="v-d2">Una inspección que termina en <em>un informe</em>.</h2>
            <p className="v-lead" style={{ marginTop: "1.25rem" }}>La mayoría de las goteras se anuncian meses antes. El informe muestra con fotos qué hay, qué urge y qué puede esperar.</p>
            <ul className="v-checks">
              {INSPECTION_INCLUDES.map((item) => (
                <li key={item.strong}><span><strong>{item.strong}</strong> {item.text}</span></li>
              ))}
            </ul>
          </Split>
        </Band>

        <Band id="plan" labelledBy="h-plan">
          <SectionHead id="h-plan" eyebrow="Plan de mantenimiento anual" title={<>Prevenir cuesta menos que <em>reparar con lluvia</em>.</>} lead="Un plan con visitas programadas, reparaciones cotizadas antes de ejecutarse y registro para el archivo de la copropiedad." />
          <Cards items={[...PLAN_ANUAL]} cols={3} />
        </Band>

        <Band tone="paper" labelledBy="h-proceso">
          <SectionHead id="h-proceso" align="center" eyebrow="Cómo trabajamos" title={<>Cuatro pasos, con algo que <em>mostrarle al consejo</em>.</>} />
          <Timeline phases={[...PROCESS_B2B]} />
        </Band>

        <Band labelledBy="h-servicios">
          <SectionHead id="h-servicios" eyebrow="Servicios" title={<>Cubierta primero, <em>y lo demás</em> en el mismo contrato.</>} />
          <Rows items={[...CUBIERTA_SERVICES]} />
        </Band>

        <Band tone="light" labelledBy="h-alturas">
          <Split media={STILLS.alturas} caption="Imagen de referencia" reverse>
            <p className="v-eyebrow">Trabajo en alturas</p>
            <h2 id="h-alturas" className="v-d2">Lo que acordamos contigo <em>antes de subir</em>.</h2>
            <ul className="v-checks">
              {BEFORE_CLIMBING.map((item) => (
                <li key={item.strong}><span><strong>{item.strong}</strong> {item.text}</span></li>
              ))}
              {credentials.map((label) => (
                <li key={label}><span><strong>{label}.</strong></span></li>
              ))}
            </ul>
          </Split>
        </Band>

        <Band tone="paper" labelledBy="h-faq">
          <SectionHead id="h-faq" eyebrow="Preguntas frecuentes" title="Lo que suelen preguntar los administradores" />
          <Faq items={FAQ_COPROPIEDADES} />
        </Band>

        <CloseForm pageType="b2b" audience="copropiedad" title={<>Agenda la inspección <em>antes de la asamblea</em>.</>} lead="Cuéntanos del edificio. Te respondemos en horario laboral para acordar la visita y confirmar el alcance." />
      </main>
      <SiteFooter />
      <MobileStickyBar pageType="b2b" />
      <JsonLd data={schema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={buildBreadcrumbSchema([{ name: "Inicio", href: "/" }, { name: "Copropiedades", href: "/copropiedades" }])} />
    </>
  );
}
