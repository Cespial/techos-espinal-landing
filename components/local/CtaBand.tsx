import type { ServiceLineId } from "@/lib/conversion";
import type { CtaSource, PageType } from "@/lib/tracking";
import WaButton from "./WaButton";
import CallButton from "./CallButton";

type Props = {
  pageType: PageType;
  heading: string;
  body: string;
  linea?: ServiceLineId;
  municipio?: string;
  source?: CtaSource;
};

/** Banda de cierre: una pregunta directa y las dos formas de contactar a Henrry. */
export default function CtaBand({ pageType, heading, body, linea, municipio, source = "final_cta" }: Props) {
  return (
    <section className="v-close v-close--center">
      <div className="v-wrap" data-reveal>
        <p className="v-eyebrow">Hablemos</p>
        <h2 className="v-d2" style={{ maxWidth: "22ch", marginInline: "auto" }}>{heading}</h2>
        <p className="v-lead">{body}</p>
        <div className="v-actions">
          <WaButton source={source} pageType={pageType} linea={linea} municipio={municipio} label="Escríbenos por WhatsApp" size="lg" variant="pill" />
          <CallButton source={source} pageType={pageType} linea={linea} municipio={municipio} size="lg" variant="pill" />
        </div>
      </div>
    </section>
  );
}
