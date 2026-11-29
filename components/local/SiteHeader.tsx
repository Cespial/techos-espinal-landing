"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { COMPANY_NAME, NAV_LINKS, type ServiceLineId } from "@/lib/conversion";
import type { PageType } from "@/lib/tracking";
import Logo from "@/components/v6/Logo";
import WaButton from "./WaButton";
import CallButton from "./CallButton";

type Props = {
  pageType: PageType;
  linea?: ServiceLineId;
  municipio?: string;
  /** La página abre con un hero oscuro a sangre: la barra empieza transparente. */
  overHero?: boolean;
};

/**
 * Cabecera única del sitio: barra fija tipo píldora. Sobre un hero empieza
 * transparente y gana fondo al bajar. En las demás páginas reserva su alto.
 */
export default function SiteHeader({ pageType, linea, municipio, overHero = false }: Props) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > 12));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Al cambiar de página se cierran el desplegable y el menú (ajuste durante el render).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpenGroup(null);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenGroup(null);
      if (menuOpen) {
        setMenuOpen(false);
        burgerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const rest = document.querySelectorAll<HTMLElement>("main, footer");
    rest.forEach((node) => (menuOpen ? node.setAttribute("inert", "") : node.removeAttribute("inert")));
    if (menuOpen) closeRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
      rest.forEach((node) => node.removeAttribute("inert"));
    };
  }, [menuOpen]);

  const hold = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenGroup(label);
  };
  const release = () => {
    closeTimer.current = setTimeout(() => setOpenGroup(null), 140);
  };

  return (
    <>
      <header className="v-header" data-over-hero={overHero} data-scrolled={scrolled || openGroup !== null}>
        <div className="v-header__bar">
          <Link href="/" aria-label={`${COMPANY_NAME}, inicio`} className="v-header__logo">
            <Logo priority />
          </Link>

          <nav className="v-nav" aria-label="Navegación principal">
            {NAV_LINKS.map((link) =>
              link.children ? (
                <div
                  key={link.href}
                  className="v-nav__group"
                  onPointerEnter={(e) => e.pointerType === "mouse" && hold(link.label)}
                  onPointerLeave={(e) => e.pointerType === "mouse" && release()}
                  onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setOpenGroup(null)}
                >
                  <button
                    type="button"
                    className="v-nav__trigger"
                    aria-expanded={openGroup === link.label}
                    aria-controls={`nav-${link.label}`}
                    onClick={() => setOpenGroup(openGroup === link.label ? null : link.label)}
                  >
                    {link.label}
                  </button>
                  <div id={`nav-${link.label}`} className="v-nav__panel" data-open={openGroup === link.label}>
                    <Link href={link.href}>
                      Para tu casa
                      <span>Visita para cotizar y precio por escrito</span>
                    </Link>
                    {link.children.map((child) => (
                      <Link key={child.href} href={child.href}>
                        {child.label}
                        <span>{child.detail}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link key={link.href} href={link.href} className="v-nav__link">
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          <div className="v-header__cta">
            <CallButton source="header" pageType={pageType} linea={linea} municipio={municipio} variant="pill" label="Llamar" />
            <Link href="/contacto" className="v-btn v-btn--primary v-btn--sm">
              Solicitar inspección
            </Link>
            <button ref={burgerRef} type="button" className="v-burger" aria-label="Abrir menú" aria-expanded={menuOpen} aria-controls="menu-movil" onClick={() => setMenuOpen(true)}>
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div id="menu-movil" className="v-mobile" data-open={menuOpen} role="dialog" aria-modal="true" aria-label="Menú" inert={!menuOpen}>
        <div className="v-mobile__top">
          <Link href="/" aria-label={`${COMPANY_NAME}, inicio`} className="v-header__logo">
            <Logo />
          </Link>
          <button ref={closeRef} type="button" className="v-burger" style={{ display: "inline-flex" }} aria-label="Cerrar menú" onClick={() => { setMenuOpen(false); burgerRef.current?.focus(); }}>
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <ul className="v-mobile__list">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
              {link.children && (
                <ul className="v-mobile__sub">
                  {link.children.map((child) => (
                    <li key={child.href}>
                      <Link href={child.href} className="v-chip">{child.label}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div className="v-mobile__actions">
          <Link href="/contacto" className="v-btn v-btn--primary">Solicitar inspección</Link>
          <WaButton source="header" pageType={pageType} linea={linea} municipio={municipio} label="Escríbenos por WhatsApp" variant="pill" />
        </div>
      </div>

      {!overHero && <div className="v-header-spacer" aria-hidden="true" />}
    </>
  );
}
