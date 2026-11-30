/*
 * Contrato del formulario de solicitud que comparten el navegador, el route
 * handler y las pruebas. Sin dependencias de Node.
 */

export const CONTACT_ENDPOINT = "/api/contacto";
export const CONTACT_TOKEN_ENDPOINT = "/api/contacto/token";

export const FIELD = Object.freeze({
  name: "name",
  organization: "organization",
  role: "role",
  email: "email",
  phone: "phone",
  municipio: "municipio",
  needType: "needType",
  message: "detalle",
  consent: "consent",
  /** Campo trampa: nombre neutro para que el autocompletado no lo llene. */
  honeypot: "hp_ref_k3",
  token: "cf_token",
  page: "pagina",
});

export const NEED_TYPES = Object.freeze([
  "Inspección de cubierta con informe",
  "Plan de mantenimiento anual",
  "Reparación o gotera puntual",
  "Impermeabilización",
  "Pintura de fachada o zonas comunes",
  "Plomería",
  "Otro",
]);

export const AUDIENCES = Object.freeze(["Copropiedad", "Empresa o institución", "Hogar"]);

export const LIMITS = Object.freeze({
  nameMin: 2,
  nameMax: 120,
  emailMax: 200,
  organizationMax: 160,
  roleMax: 100,
  phoneMin: 7,
  phoneMax: 20,
  municipioMax: 60,
  needTypeMax: 120,
  messageMax: 3000,
  maxUrls: 2,
  pageMax: 200,
  bodyMax: 16 * 1024,
});

export const TOKEN_WINDOW = Object.freeze({
  minAgeMs: 3_000,
  maxAgeMs: 2 * 60 * 60 * 1000,
});
