import type { Metadata } from "next";
import { SITE_URL, COMPANY_NAME } from "@/lib/conversion";
import { buildLocalBusinessNode } from "@/lib/business";
import { COVERAGE_AREAS, coverageHref } from "@/lib/coverage-areas";
import { CUBIERTA_SERVICES, PROCESS_B2B, BEFORE_CLIMBING } from "@/lib/b2b";
import { B2B_LINE, confirmedCredentials } from "@/lib/company";
import { OWNER } from "@/lib/owner";
import { HERO_VIDEO, VALLE_VIDEO, STILLS } from "@/lib/media";
import JsonLd from "@/components/local/JsonLd";
import SiteHeader from "@/components/local/SiteHeader";
import SiteFooter from "@/components/local/SiteFooter";
import RecentWork from "@/components/local/RecentWork";
import LocalLinks from "@/components/local/LocalLinks";
import MobileStickyBar from "@/components/local/MobileStickyBar";
import WaButton from "@/components/local/WaButton";
import Link from "next/link";
import { Band, Button, Hero, PhotoCards, Rows, SectionHead, Split, Timeline, VideoBand } from "@/components/v6/primitives";
import CloseForm from "@/components/v6/CloseForm";

const TITLE = "Cubiertas y mantenimiento para edificios y empresas en Medellín";
const DESCRIPTION =
  "Mantenimiento de cubiertas, impermeabilización, canoas y trabajo en alturas para copropiedades, empresas y hogares en Medellín y el Valle de Aburrá. Inspección con informe fotográfico y cotización por escrito.";

const SHARE_TITLE = `${COMPANY_NAME} · Cubiertas y mantenimiento en Medellín`;
const SHARE_DESCRIPTION =
  "Impermeabilización, canoas y trabajo en alturas. Inspección con informe fotográfico y cotización por escrito.";
const SHARE_IMAGE_ALT = "Espinal Servicios: cubiertas y mantenimiento para edificios, empresas y hogares en Medellín y el Valle de Aburrá";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | ${COMPANY_NAME}` },
  description: DESCRIPTION,
  alternates: { canonical: SITE_URL },
  // La vista previa de WhatsApp corta el título y la descripción a unas dos líneas:
  // van más cortos que los de buscadores y con la marca primero.
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: COMPANY_NAME,
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    url: SITE_URL,
    images: [{ url: "/og/og-portada-v2.jpg", width: 1200, height: 630, type: "image/jpeg", alt: SHARE_IMAGE_ALT }],
  },
  twitter: { card: "summary_large_image", title: SHARE_TITLE, description: SHARE_DESCRIPTION, images: ["/og/og-portada-v2.jpg"] },
};

const businessSchema = {
  "@context": "https://schema.org",
  ...buildLocalBusinessNode({
    description:
      "Empresa de cubiertas y mantenimiento para copropiedades, empresas y hogares en Medellín y Valle de Aburrá, dirigida por Henrry Espinal. Techos, impermeabilización, canoas, pintura y plomería, con cotización por escrito.",
  }),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: `Servicios de ${COMPANY_NAME}`,
    itemListElement: [
      { "@type": "OfferCatalog", name: "Mantenimiento de cubiertas para copropiedades", url: `${SITE_URL}/copropiedades`, description: "Inspección de cubierta con informe fotográfico y plan de mantenimiento anual para propiedad horizontal." },
      { "@type": "OfferCatalog", name: "Mantenimiento para empresas e instituciones", url: `${SITE_URL}/empresas`, description: "Cubiertas, canoas, pintura y plomería para bodegas, locales e instituciones, por proyecto o con contrato marco." },
      { "@type": "OfferCatalog", name: "Techos y cubiertas", url: `${SITE_URL}/servicios/techos`, description: "Impermeabilización, reparación de goteras, mantenimiento de canoas y cubiertas." },
      { "@type": "OfferCatalog", name: "Pintura y acabados", url: `${SITE_URL}/servicios/pintura`, description: "Pintura interior y exterior, resanes, estuco y acabado de fachadas." },
      { "@type": "OfferCatalog", name: "Plomería", url: `${SITE_URL}/servicios/plomeria`, description: "Reparación de fugas, destape de desagües, cambio de grifería y mantenimiento hidráulico." },
    ],
  },
};

const AUDIENCES = [
  { href: "/copropiedades", kicker: "Propiedad horizontal", title: "Copropiedades", text: "Inspección de cubierta con informe y plan anual para presentar al consejo.", more: "Ver oferta para edificios", image: STILLS.copropiedades },
  { href: "/empresas", kicker: "Empresas e instituciones", title: "Empresas", text: "Bodegas, locales, colegios y clínicas, por proyecto o con contrato marco.", more: "Ver oferta para empresas", image: STILLS.empresas },
  { href: "/hogares", kicker: "Casas y apartamentos", title: "Hogares", text: "Techos, pintura y plomería a domicilio, con visita para cotizar sin costo.", more: "Ver servicios para tu casa", image: STILLS.hogares },
];

export default function Home() {
  const credentials = confirmedCredentials();
  return (
    <>
      <SiteHeader pageType="home" overHero />
      <main id="main-content">
        <Hero
          video={HERO_VIDEO}
          eyebrow={`Espinal · ${B2B_LINE}`}
          title={<>Cubiertas que <em>no dan sorpresas</em> cuando llueve.</>}
          lead="Mantenimiento, impermeabilización y reparación de cubiertas para copropiedades, empresas y hogares en Medellín y el Valle de Aburrá."
          actions={
            <>
              <Button href="/contacto">Solicitar inspección</Button>
              <Button href="/hogares" variant="ghost">Es para mi casa</Button>
            </>
          }
        />

        <Band tone="light" labelledBy="h-audiencias">
          <SectionHead id="h-audiencias" eyebrow="A quién servimos" title={<>Tres formas de trabajar, <em>un mismo equipo</em>.</>} lead="Cada cliente compra distinto: un consejo necesita un informe, una planta necesita continuidad y una casa necesita rapidez." />
          <PhotoCards items={AUDIENCES} />
        </Band>

        <Band labelledBy="h-servicios">
          <SectionHead id="h-servicios" eyebrow="Qué hacemos" title={<>Todo lo que pasa <em>sobre el techo</em>, y lo que lo acompaña.</>} lead="La cubierta es nuestra especialidad. Pintura y plomería van en el mismo contrato cuando hacen falta." />
          <Rows items={[...CUBIERTA_SERVICES]} />
        </Band>

        <Band tone="paper" labelledBy="h-proceso">
          <SectionHead id="h-proceso" align="center" eyebrow="Cómo trabajamos" title={<>De la inspección al <em>acta de entrega</em>.</>} lead="Cuatro pasos, cada uno con algo que puedes mostrarle al consejo o a tu jefe de mantenimiento." />
          <Timeline phases={[...PROCESS_B2B]} />
        </Band>

        <VideoBand id="valle" video={VALLE_VIDEO} eyebrow="Cobertura" title={<>Medellín y el <em>Valle de Aburrá</em>.</>} lead="Atendemos los diez municipios del valle y el Oriente cercano, según disponibilidad.">
          <ul className="v-chips" style={{ marginTop: "1.75rem", justifyContent: "inherit", maxWidth: "40rem" }}>
            {COVERAGE_AREAS.map((area) => (
              <li key={area.slug}>
                <Link href={coverageHref(area)} className="v-chip">{area.name}</Link>
              </li>
            ))}
          </ul>
        </VideoBand>

        <Band tone="light" labelledBy="h-alturas">
          <Split media={STILLS.alturas} caption="Imagen de referencia">
            <p className="v-eyebrow">Trabajo en alturas</p>
            <h2 id="h-alturas" className="v-d2">Antes de subir, <em>lo revisamos contigo</em>.</h2>
            <p className="v-lead" style={{ marginTop: "1.25rem" }}>Una cubierta es un sitio de riesgo. Cada trabajo empieza por acordar cómo se entra, de dónde se asegura el personal y qué se protege abajo.</p>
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

        <RecentWork />

        <Band labelledBy="h-equipo">
          <Split media={STILLS.impermeabilizacion} caption="Imagen de referencia" reverse>
            <p className="v-eyebrow">Quién está detrás</p>
            <h2 id="h-equipo" className="v-d2">El equipo de <em>{OWNER.name}</em>.</h2>
            <p className="v-lead" style={{ marginTop: "1.25rem" }}>Henrry dirige cada trabajo. Revisamos el problema en sitio, te damos el precio por escrito antes de empezar y dejamos garantía firmada.</p>
            <div className="v-actions" style={{ marginTop: "2rem" }}>
              <Button href="/nosotros" variant="ghost">Conoce al equipo</Button>
              <WaButton source="owner" pageType="home" label="Escríbenos por WhatsApp" variant="pill" size="lg" />
            </div>
          </Split>
        </Band>

        <LocalLinks tone="slate" />

        <CloseForm pageType="home" title={<>Empecemos por <em>ver la cubierta</em>.</>} lead="Cuéntanos del edificio o la empresa. Te respondemos en horario laboral para acordar la visita." />
      </main>
      <SiteFooter />
      <MobileStickyBar pageType="home" />
      <JsonLd data={businessSchema} />
    </>
  );
}
