import type { ReactNode } from "react";
import { PHONE_DISPLAY, PHONE_E164, buildWaLink } from "@/lib/conversion";
import { NAP } from "@/lib/business";
import { CONTACT_EMAIL } from "@/lib/company";
import type { PageType } from "@/lib/tracking";
import LeadForm from "./LeadForm.client";

type Props = {
  pageType: PageType;
  title: ReactNode;
  lead: string;
  eyebrow?: string;
  audience?: "copropiedad" | "empresa" | "general";
  defaultNeed?: string;
  /** En /contacto el título es el h1 de la página. */
  as?: "h1" | "h2";
};

/** Banda de cierre con el formulario de solicitud y los canales directos. */
export default function CloseForm({ pageType, title, lead, eyebrow = "Solicitar inspección", audience, defaultNeed, as: Tag = "h2" }: Props) {
  return (
    <section id="solicitud" className="v-close" aria-labelledby="h-solicitud">
      <div className="v-wrap v-close__grid" style={Tag === "h1" ? { paddingTop: "5rem" } : undefined}>
        <div data-reveal>
          <p className="v-eyebrow">{eyebrow}</p>
          <Tag id="h-solicitud" className={Tag === "h1" ? "v-d1" : "v-d2"}>{title}</Tag>
          <p className="v-lead" style={{ marginTop: "1.4rem" }}>{lead}</p>
          <ul className="v-close__channels">
            <li>
              <span>WhatsApp y llamadas</span>
              <a href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a>
              {" · "}
              <a href={buildWaLink({ intent: "empresa" })} target="_blank" rel="noreferrer noopener">Abrir WhatsApp</a>
            </li>
            {CONTACT_EMAIL && (
              <li>
                <span>Correo</span>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </li>
            )}
            <li>
              <span>Horario</span>
              {NAP.hours}
            </li>
          </ul>
        </div>
        <div data-reveal>
          <LeadForm pageType={pageType} audience={audience} defaultNeed={defaultNeed} />
        </div>
      </div>
    </section>
  );
}
