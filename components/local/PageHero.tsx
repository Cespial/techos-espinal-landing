import Image from "next/image";
import type { ServiceLineId } from "@/lib/conversion";
import type { PageType } from "@/lib/tracking";
import type { Illustration } from "@/lib/illustrations";
import WaButton from "./WaButton";
import CallButton from "./CallButton";
import OwnerCard from "./OwnerCard";

type Props = {
  pageType: PageType;
  h1: string;
  intro: string;
  bullets?: readonly string[];
  municipio?: string;
  linea?: ServiceLineId;
  servicio?: string;
  ctaLabel: string;
  illustration?: Illustration;
  /** Muestra la franja de Henrry debajo de la acción principal. */
  withOwner?: boolean;
};

/** El contacto precede a la ilustración también en el orden de lectura móvil. */
export default function PageHero({ pageType, h1, intro, bullets, municipio, linea, servicio, ctaLabel, illustration, withOwner = true }: Props) {
  const portrait = illustration ? illustration.height > illustration.width : false;
  return (
    <section className="v-legacy-hero pb-14 pt-4 md:pb-20 md:pt-6">
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 ${illustration ? "grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center lg:gap-10" : ""}`}>
        <div className="min-w-0">
          {municipio && (
            <p className="v-eyebrow" style={{ marginBottom: "0.75rem" }}>
                            {municipio}, Antioquia
            </p>
          )}
          <h1 className="v-d2 max-w-4xl" style={{ fontSize: "clamp(2.1rem, 4.2vw, 3.6rem)" }}>
            {h1}
          </h1>
          <p className="v-lead" style={{ marginTop: "1.4rem" }}>{intro}</p>
          {bullets && bullets.length > 0 && (
            <ul className="mt-6 flex max-w-2xl flex-wrap gap-x-6 gap-y-2 text-sm" style={{ color: "var(--v-fg-soft)" }}>
              {bullets.map((b) => (
                <li key={b} className="border-l-2 pl-3" style={{ borderColor: "var(--v-accent-hi)" }}>
                  {b}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <WaButton source="hero" pageType={pageType} linea={linea} municipio={municipio} servicio={servicio} label={ctaLabel} size="lg" variant="pill" />
            <CallButton source="hero" pageType={pageType} linea={linea} municipio={municipio} size="lg" variant="pill" />
          </div>
          {withOwner && (
            <div className="mt-8 max-w-2xl">
              <OwnerCard variant="compact" municipio={municipio} />
            </div>
          )}
        </div>
        {illustration && (
          <Image
            src={illustration.src}
            alt={illustration.alt}
            width={illustration.width}
            height={illustration.height}
            sizes={portrait ? "(min-width: 416px) 384px, calc(100vw - 32px)" : "(min-width: 480px) 448px, calc(100vw - 32px)"}
            className={`mx-auto h-auto w-full rounded-3xl ${portrait ? "max-w-sm" : "max-w-md"}`}
          />
        )}
      </div>
    </section>
  );
}
