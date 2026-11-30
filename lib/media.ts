/*
 * Video e imágenes de ambiente. Son material de archivo con licencia (ver
 * public/media/CREDITOS.md): ilustran el oficio, no son trabajos propios.
 * Las fotos de trabajos reales entran solo por RECENT_WORK en lib/owner.ts.
 */

export type VideoSource = { src: string; type: string; media?: string };
export type VideoSet = { poster: string; sources: VideoSource[] };

const MOBILE = "(max-width: 760px)";

function videoSet(name: string): VideoSet {
  return {
    poster: `/media/${name}-poster`,
    sources: [
      { src: `/media/${name}-480.mp4`, type: "video/mp4", media: MOBILE },
      { src: `/media/${name}-av1.mp4`, type: 'video/mp4; codecs="av01.0.08M.08"' },
      { src: `/media/${name}-hevc.mp4`, type: 'video/mp4; codecs="hvc1"' },
      { src: `/media/${name}.mp4`, type: "video/mp4" },
    ],
  };
}

export const HERO_VIDEO = videoSet("hero");
export const VALLE_VIDEO = videoSet("valle");

export type Still = { src: string; alt: string };

export const STILLS = {
  copropiedades: { src: "/media/card-copropiedades.webp", alt: "Vista aérea de torres residenciales" },
  empresas: { src: "/media/card-empresas.webp", alt: "Vista aérea de cubiertas de bodegas industriales" },
  hogares: { src: "/media/card-hogares.webp", alt: "Techo de teja de barro de una casa" },
  alturas: { src: "/media/alturas.webp", alt: "Técnico suspendido con cuerdas en la fachada de un edificio" },
  impermeabilizacion: { src: "/media/impermeabilizacion.webp", alt: "Aplicación de impermeabilizante con rodillo sobre una terraza" },
  plataforma: { src: "/media/plataforma.webp", alt: "Plataforma colgante con dos técnicos en la fachada de una torre" },
  cubiertaTeja: { src: "/media/cubierta-teja.webp", alt: "Vista aérea de una cubierta de teja de barro con daños" },
} satisfies Record<string, Still>;
