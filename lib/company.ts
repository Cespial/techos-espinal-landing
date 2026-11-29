/* ------------------------------------------------------------------ */
/*  EMPRESA: datos legales y credenciales (fuente única)               */
/* ------------------------------------------------------------------ */

/** Línea empresarial: cómo se nombra la oferta para edificios y empresas. */
export const B2B_LINE = "Cubiertas y mantenimiento";

/**
 * Datos legales. Vacíos hasta que la sociedad esté inscrita en la Cámara de
 * Comercio: mientras tanto el sitio no muestra razón social ni NIT.
 */
export const LEGAL = {
  razonSocial: process.env.NEXT_PUBLIC_RAZON_SOCIAL ?? "",
  nit: process.env.NEXT_PUBLIC_NIT ?? "",
} as const;

/** Correo público. Vacío hasta que exista el buzón corporativo. */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";

/**
 * Credenciales. Cada una se enciende solo cuando el negocio la confirma con
 * el documento en la mano; apagada, la página no la menciona como cumplida.
 * Nunca se publica una certificación, póliza o cifra que no exista.
 */
export const CREDENTIALS = {
  /** Personal con curso de trabajo en alturas vigente (Resolución 4272 de 2021). */
  alturasCertificado: false,
  /** Coordinador de trabajo en alturas designado y certificado. */
  coordinadorAlturas: false,
  /** Afiliación a ARL en clase de riesgo V para el personal operativo. */
  arlRiesgoV: false,
  /** Póliza de responsabilidad civil extracontractual vigente. */
  polizaRce: false,
  /** Sistema de gestión de seguridad y salud en el trabajo documentado. */
  sgSst: false,
  /** Años de experiencia de Henrry en cubiertas. null: no se publica cifra. */
  aniosExperiencia: null as number | null,
} as const;

export type CredentialKey = Exclude<keyof typeof CREDENTIALS, "aniosExperiencia">;

/** Texto de cada credencial cuando está confirmada. */
export const CREDENTIAL_LABELS: Record<CredentialKey, string> = {
  alturasCertificado: "Personal con curso de trabajo en alturas vigente",
  coordinadorAlturas: "Coordinador de trabajo en alturas en cada obra",
  arlRiesgoV: "Afiliación a ARL en clase de riesgo V",
  polizaRce: "Póliza de responsabilidad civil extracontractual",
  sgSst: "Sistema de gestión de seguridad y salud en el trabajo",
};

export function confirmedCredentials(): string[] {
  return (Object.keys(CREDENTIAL_LABELS) as CredentialKey[]).filter((key) => CREDENTIALS[key]).map((key) => CREDENTIAL_LABELS[key]);
}
