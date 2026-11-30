import Link from "next/link";
import { COMPANY_NAME, LINE_OPTIONS } from "@/lib/conversion";
import { NAP, GBP_URL } from "@/lib/business";
import { OWNER } from "@/lib/owner";
import { B2B_LINE, CONTACT_EMAIL, LEGAL } from "@/lib/company";
import Logo from "@/components/v6/Logo";
import Reveal from "@/components/v6/Reveal.client";
import FooterPhone from "./FooterPhone";

/** Pie único del sitio, con NAP visible. Los datos legales aparecen solo cuando existen. */
export default function SiteFooter() {
  const legalName = LEGAL.razonSocial || COMPANY_NAME;
  return (
    <footer className="v-footer">
      <div className="v-wrap">
        <div className="v-footer__grid">
          <div className="v-footer__brand">
            <Link href="/" aria-label={`${COMPANY_NAME}, inicio`} className="v-header__logo">
              <Logo height={38} />
            </Link>
            <p>
              {COMPANY_NAME} es una empresa de {B2B_LINE.toLowerCase()} para copropiedades, empresas y hogares en {NAP.area}, fundada y dirigida por {OWNER.name}.
            </p>
            <address>
              <FooterPhone /> (WhatsApp y llamadas)
              <br />
              {CONTACT_EMAIL && (
                <>
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                  <br />
                </>
              )}
              {NAP.hours}
            </address>
          </div>

          <nav className="v-footer__col" aria-label="Empresas">
            <p>Edificios y empresas</p>
            <ul>
              <li><Link href="/copropiedades">Copropiedades</Link></li>
              <li><Link href="/empresas">Empresas e instituciones</Link></li>
              <li><Link href="/contacto">Solicitar inspección</Link></li>
            </ul>
          </nav>

          <nav className="v-footer__col" aria-label="Hogares">
            <p>Hogares</p>
            <ul>
              <li><Link href="/hogares">Para tu casa</Link></li>
              {LINE_OPTIONS.map((line) => (
                <li key={line.id}><Link href={`/servicios/${line.id}`}>{line.label}</Link></li>
              ))}
              <li><Link href="/soluciones">Soluciones para tu hogar y negocio</Link></li>
              <li><Link href="/cobertura">Cobertura en el Valle y Oriente</Link></li>
            </ul>
          </nav>

          <nav className="v-footer__col" aria-label="Más">
            <p>Empresa</p>
            <ul>
              <li><Link href="/nosotros">Quiénes somos</Link></li>
              <li><Link href="/blog">Guías y precios</Link></li>
              {GBP_URL && (
                <li><a href={GBP_URL} target="_blank" rel="noreferrer noopener">Reseñas en Google</a></li>
              )}
              <li><Link href="/terminos">Términos y condiciones</Link></li>
              <li><Link href="/privacidad">Política de privacidad</Link></li>
            </ul>
          </nav>
        </div>
        <div className="v-footer__bottom">
          <span>
            © {new Date().getFullYear()} {legalName}
            {LEGAL.nit ? ` · NIT ${LEGAL.nit}` : ""}
          </span>
          <span>{NAP.area}</span>
        </div>
      </div>
      <Reveal />
    </footer>
  );
}
