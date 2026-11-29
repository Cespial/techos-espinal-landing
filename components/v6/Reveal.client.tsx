"use client";

import { useEffect } from "react";

/**
 * Entrada por scroll: marca `data-revealed` cuando el elemento cruza el 88 %
 * del alto de la ventana. El CSS solo oculta contenido bajo `html[data-motion]`,
 * que este componente pone al montar: sin JavaScript nada queda oculto.
 */
export default function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.setAttribute("data-revealed", ""));
      return;
    }
    // Lo que ya está en pantalla no se oculta: se marca antes de activar el modo.
    const limit = window.innerHeight * 0.88;
    const pending = nodes.filter((n) => {
      if (n.getBoundingClientRect().top < limit) {
        n.setAttribute("data-revealed", "");
        return false;
      }
      return true;
    });
    root.setAttribute("data-motion", "");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-revealed", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    pending.forEach((n) => observer.observe(n));
    return () => {
      observer.disconnect();
      root.removeAttribute("data-motion");
    };
  }, []);
  return null;
}
