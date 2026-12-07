"use client";

import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import type { VideoSet } from "@/lib/media";

type Props = VideoSet & { lazy?: boolean };

type Connection = { saveData?: boolean; effectiveType?: string };

const subscribeNever = () => () => {};
function pickMode(): "none" | "mobile" | "desktop" {
  const connection = (navigator as Navigator & { connection?: Connection }).connection;
  if (connection?.saveData || connection?.effectiveType === "slow-2g" || connection?.effectiveType === "2g") return "none";
  return window.matchMedia("(max-width: 760px)").matches ? "mobile" : "desktop";
}

/**
 * Video de fondo. El servidor solo envía el póster; el <video> se monta en el
 * navegador, nunca con ahorro de datos o red 2G, y solo se reproduce si la
 * persona no pidió menos movimiento. Las bandas `lazy` cargan al acercarse.
 */
export default function HeroVideo({ poster, sources, lazy = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  // "none" en el servidor y con ahorro de datos o 2G; en el navegador, móvil o escritorio.
  const mode = useSyncExternalStore(subscribeNever, pickMode, () => "none" as const);
  const picked = useMemo(() => {
    if (mode === "none") return null;
    const mobile = sources.filter((s) => s.media);
    return mode === "mobile" && mobile.length ? mobile : sources.filter((s) => !s.media);
  }, [mode, sources]);

  useEffect(() => {
    const video = ref.current;
    if (!video || !picked) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = !lazy;
    // Se muestra solo cuando de verdad avanza: mientras carga se ve el póster (mismo cuadro).
    const ready = () => video.setAttribute("data-ready", "");
    video.addEventListener("playing", ready);
    const sync = () => {
      if (reduce.matches || !visible) video.pause();
      else void video.play().catch(() => {});
    };
    reduce.addEventListener("change", sync);
    let observer: IntersectionObserver | undefined;
    if (lazy) {
      observer = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          sync();
        },
        { rootMargin: "300px" },
      );
      observer.observe(video);
    } else {
      sync();
    }
    return () => {
      reduce.removeEventListener("change", sync);
      video.removeEventListener("playing", ready);
      observer?.disconnect();
    };
  }, [picked, lazy]);

  const srcSet = (ext: string) => [828, 1280, 1920].map((w) => `${poster}-${w}.${ext} ${w}w`).join(", ");

  return (
    <div className="v-media-bg" aria-hidden="true">
      <picture>
        <source type="image/avif" srcSet={srcSet("avif")} sizes="100vw" />
        <source type="image/webp" srcSet={srcSet("webp")} sizes="100vw" />
        <img src={`${poster}.jpg`} alt="" width={1920} height={1080} decoding="async" loading={lazy ? "lazy" : "eager"} fetchPriority={lazy ? "low" : "high"} />
      </picture>
      {picked && (
        <video ref={ref} muted loop playsInline preload={lazy ? "none" : "auto"} poster={`${poster}.jpg`}>
          {picked.map((s) => (
            <source key={s.src} src={s.src} type={s.type} />
          ))}
        </video>
      )}
    </div>
  );
}
