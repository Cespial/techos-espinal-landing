import Link from "next/link";
import type { ReactNode } from "react";
import type { Still, VideoSet } from "@/lib/media";
import HeroVideo from "./HeroVideo.client";

type Tone = "dark" | "black" | "light" | "paper";
const TONE: Record<Tone, string> = { dark: "", black: "v-band--black", light: "v-band--light", paper: "v-band--paper" };

export function Band({ id, tone = "dark", tight, children, labelledBy }: { id?: string; tone?: Tone; tight?: boolean; children: ReactNode; labelledBy?: string }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`v-band ${TONE[tone]} ${tight ? "v-band--tight" : ""}`}>
      <div className="v-wrap">{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="v-eyebrow">{children}</p>;
}

type HeadProps = {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  link?: { href: string; label: string };
  align?: "split" | "center";
};

export function SectionHead({ id, eyebrow, title, lead, link, align = "split" }: HeadProps) {
  if (align === "center") {
    return (
      <div className="v-head v-head--center" data-reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id={id} className="v-d2">{title}</h2>
        {lead && <p className="v-lead">{lead}</p>}
      </div>
    );
  }
  return (
    <div className="v-head v-head--split" data-reveal>
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id={id} className="v-d2">{title}</h2>
      </div>
      {(lead || link) && (
        <div>
          {lead && <p className="v-lead">{lead}</p>}
          {link && (
            <Link href={link.href} className="v-head__link">
              {link.label} →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

type ButtonProps = { href: string; variant?: "primary" | "accent" | "ghost"; small?: boolean; children: ReactNode };

/** Enlace con forma de botón. Los de conversión (WhatsApp, llamada) usan WaButton y CallButton. */
export function Button({ href, variant = "primary", small, children }: ButtonProps) {
  const className = `v-btn v-btn--${variant} ${small ? "v-btn--sm" : ""}`;
  if (href.startsWith("/")) return <Link href={href} className={className}>{children}</Link>;
  return <a href={href} className={className}>{children}</a>;
}

type HeroProps = {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  note?: ReactNode;
  actions?: ReactNode;
  crumbs?: { href?: string; label: string }[];
  video?: VideoSet;
  image?: Still;
  size?: "full" | "short" | "plain";
  wide?: boolean;
};

/** Hero de página: el único h1. Video, foto o fondo plano, con el texto abajo. */
export function Hero({ eyebrow, title, lead, note, actions, crumbs, video, image, size = "full", wide }: HeroProps) {
  return (
    <section className={`v-hero ${size === "short" ? "v-hero--short" : ""} ${size === "plain" ? "v-hero--plain" : ""} ${wide ? "v-hero--wide" : ""}`}>
      {video ? (
        <HeroVideo {...video} />
      ) : (
        <div className="v-media-bg" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {image && <img src={image.src} alt="" decoding="async" fetchPriority="high" />}
        </div>
      )}
      <div className="v-hero__inner">
        {crumbs && (
          <nav aria-label="Migas de pan">
            <ol className="v-crumbs">
              {crumbs.map((c) => (
                <li key={c.label}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="v-d1">{title}</h1>
        {lead && <p className="v-lead">{lead}</p>}
        {actions && <div className="v-actions">{actions}</div>}
        {note && <p className="v-hero__note">{note}</p>}
      </div>
    </section>
  );
}

export function VideoBand({ id, eyebrow, title, lead, video, children }: { id?: string; eyebrow: string; title: ReactNode; lead?: ReactNode; video: VideoSet; children?: ReactNode }) {
  return (
    <section id={id} className="v-videoband">
      <HeroVideo {...video} lazy />
      <div className="v-videoband__inner" data-reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="v-d2">{title}</h2>
        {lead && <p className="v-lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export type PhotoCardItem = { href: string; kicker: string; title: string; text: string; more: string; image: Still };

export function PhotoCards({ items }: { items: PhotoCardItem[] }) {
  return (
    <div className="v-photo-grid">
      {items.map((item, i) => (
        <Link key={item.href} href={item.href} className="v-photo-card" data-reveal style={{ "--v-delay": `${i * 0.08}s` } as React.CSSProperties}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.image.src} alt={item.image.alt} width={900} height={1200} loading="lazy" decoding="async" />
          <span className="v-photo-card__kicker">{item.kicker}</span>
          <h3 className="v-photo-card__title">{item.title}</h3>
          <p className="v-photo-card__text">{item.text}</p>
          <span className="v-photo-card__more">{item.more}</span>
        </Link>
      ))}
    </div>
  );
}

export function Rows({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="v-rows">
      {items.map((item, i) => (
        <li key={item.title} className="v-row" data-reveal>
          <span className="v-row__n">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="v-row__title">{item.title}</h3>
          <p className="v-row__text">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Timeline({ phases, outLabel = "Entregable" }: { phases: { title: string; text: string; out?: string }[]; outLabel?: string }) {
  return (
    <ol className="v-timeline">
      {phases.map((phase, i) => (
        <li key={phase.title} className="v-phase" data-reveal style={{ "--v-delay": `${i * 0.08}s` } as React.CSSProperties}>
          <span className="v-phase__n">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="v-phase__title">{phase.title}</h3>
          <p className="v-phase__text">{phase.text}</p>
          {phase.out && (
            <>
              <span className="v-phase__label">{outLabel}</span>
              <p className="v-phase__out">{phase.out}</p>
            </>
          )}
        </li>
      ))}
    </ol>
  );
}

export function Split({ children, media, caption, reverse }: { children: ReactNode; media: Still; caption?: string; reverse?: boolean }) {
  return (
    <div className={`v-split ${reverse ? "v-split--reverse" : ""}`}>
      <div data-reveal>{children}</div>
      <figure className="v-shot" data-reveal style={{ margin: 0 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={media.src} alt={media.alt} width={1600} height={900} loading="lazy" decoding="async" />
        {caption && <figcaption>{caption}</figcaption>}
      </figure>
    </div>
  );
}

export function Cards({ items, cols = 3 }: { items: { label?: string; title: string; text: string; href?: string; more?: string }[]; cols?: 2 | 3 | 4 }) {
  return (
    <div className={`v-cards v-cards--${cols}`}>
      {items.map((item, i) => {
        const body = (
          <>
            {item.label && <span className="v-card__label">{item.label}</span>}
            <h3 className="v-card__title">{item.title}</h3>
            <p className="v-card__text">{item.text}</p>
            {item.href && <span className="v-card__more">{item.more ?? "Ver más"}</span>}
          </>
        );
        const style = { "--v-delay": `${i * 0.06}s` } as React.CSSProperties;
        return item.href ? (
          <Link key={item.title} href={item.href} className="v-card" data-reveal style={style}>{body}</Link>
        ) : (
          <div key={item.title} className="v-card" data-reveal style={style}>{body}</div>
        );
      })}
    </div>
  );
}

export function Faq({ items }: { items: readonly { question: string; answer: string }[] }) {
  return (
    <div className="v-faq">
      {items.map((item) => (
        <details key={item.question}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
