import { LIMITS } from "./fields.mjs";

/** Validación del lado del servidor: es la que decide. */

const URL_PATTERN = /\b(?:https?:\/\/|www\.)[^\s<>"]+/gi;
const EMAIL_PATTERN = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

/** @param {unknown} value */
function text(value) {
  return typeof value === "string" ? value.replace(CONTROL_CHARS, "").trim() : "";
}
/** Una línea, sin saltos. @param {unknown} value */
function line(value) {
  return text(value).replace(/\s+/g, " ");
}
/** @param {string} value */
export function countUrls(value) {
  return (value.match(URL_PATTERN) ?? []).length;
}
/** @param {string} value */
export function isValidEmail(value) {
  return value.length <= LIMITS.emailMax && EMAIL_PATTERN.test(value);
}
/** Deja dígitos y un + inicial. @param {unknown} value */
export function normalizePhone(value) {
  const raw = line(value);
  const digits = raw.replace(/\D/g, "");
  return (raw.startsWith("+") ? "+" : "") + digits;
}

/**
 * @typedef {{ name: string, organization: string, role: string, email: string, phone: string, municipio: string, needType: string, message: string }} LeadInput
 * @typedef {"invalid_name" | "invalid_organization" | "invalid_email" | "invalid_phone" | "invalid_message" | "too_many_links" | "consent_required"} ValidationError
 */

/**
 * @param {Record<string, unknown>} raw
 * @returns {{ ok: true, value: LeadInput } | { ok: false, error: ValidationError }}
 */
export function validateLead(raw) {
  const name = line(raw.name);
  const organization = line(raw.organization);
  const role = line(raw.role).slice(0, LIMITS.roleMax);
  const email = line(raw.email).toLowerCase();
  const phone = normalizePhone(raw.phone);
  const municipio = line(raw.municipio).slice(0, LIMITS.municipioMax);
  const needType = line(raw.needType).slice(0, LIMITS.needTypeMax);
  const message = text(raw.message).replace(/\r\n?/g, "\n");

  if (raw.consent !== true && raw.consent !== "on" && raw.consent !== "true") {
    return { ok: false, error: "consent_required" };
  }
  if (name.length < LIMITS.nameMin || name.length > LIMITS.nameMax) return { ok: false, error: "invalid_name" };
  if (organization.length > LIMITS.organizationMax) return { ok: false, error: "invalid_organization" };
  if (!isValidEmail(email)) return { ok: false, error: "invalid_email" };
  const digits = phone.replace(/\D/g, "").length;
  if (digits < LIMITS.phoneMin || digits > LIMITS.phoneMax) return { ok: false, error: "invalid_phone" };
  if (message.length > LIMITS.messageMax) return { ok: false, error: "invalid_message" };
  if (countUrls(message) > LIMITS.maxUrls) return { ok: false, error: "too_many_links" };

  return { ok: true, value: { name, organization, role, email, phone, municipio, needType, message } };
}

/** Ruta de origen: solo un path propio. @param {unknown} value */
export function sanitizePage(value) {
  const page = line(value);
  if (!page.startsWith("/") || page.startsWith("//") || page.length > LIMITS.pageMax) return "";
  return page;
}
