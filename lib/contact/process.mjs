import { buildEmail, buildRows, resolveMailConfig, resolveSheetConfig, sheetSafe } from "./email.mjs";
import { FIELD } from "./fields.mjs";
import { resolveSecret, verifyToken } from "./token.mjs";
import { sanitizePage, validateLead } from "./validate.mjs";

/*
 * La decisión completa sobre una solicitud, sin HTTP. Orden: trampa → límite
 * por IP → secreto → marca de tiempo → nonce → validación → entrega.
 * La entrega va en paralelo al correo (Resend) y a la hoja (webhook). Basta
 * con que uno de los dos canales reciba la solicitud; si no hay ninguno
 * configurado responde 503 `not_configured` y el formulario ofrece WhatsApp.
 * Los rechazos antibot responden `{ ok: true }` sin entregar.
 */

/** @typedef {{ status: number, body: { ok: true } | { ok: false, error: string }, outcome: string }} LeadResult */

/** @param {string} outcome @returns {LeadResult} */
const silent = (outcome) => ({ status: 200, body: { ok: true }, outcome });
/** @param {number} status @param {string} error @returns {LeadResult} */
const fail = (status, error) => ({ status, body: { ok: false, error }, outcome: error });

/**
 * @param {{
 *   fields: Record<string, unknown>,
 *   ip: string,
 *   env: Record<string, string | undefined>,
 *   limiter: { hit(key: string, now?: number): boolean },
 *   nonces: { has(nonce: string, now?: number): boolean, add(nonce: string, now?: number): void },
 *   fetchImpl: (url: string, init: any) => Promise<{ ok: boolean, status: number }>,
 *   now?: number,
 *   log?: (message: string) => void,
 * }} options
 * @returns {Promise<LeadResult>}
 */
export async function processSubmission({ fields, ip, env, limiter, nonces, fetchImpl, now = Date.now(), log = (m) => console.warn(m) }) {
  const honeypot = fields[FIELD.honeypot];
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    log("[contacto] descartado: campo trampa con valor");
    return silent("honeypot");
  }
  if (!limiter.hit(ip, now)) {
    log("[contacto] límite por IP alcanzado");
    return fail(429, "rate_limited");
  }

  const mail = resolveMailConfig(env);
  const sheet = resolveSheetConfig(env);
  if (!mail.ready && !sheet.url) return fail(503, "not_configured");

  const secret = resolveSecret(env);
  if (!secret) return fail(503, "not_configured");

  const check = verifyToken(secret, fields[FIELD.token], now);
  if (!check.ok) {
    log(`[contacto] descartado: marca de tiempo (${check.reason})`);
    return silent(`token_${check.reason}`);
  }
  if (nonces.has(check.nonce, now)) {
    log("[contacto] descartado: marca de tiempo ya usada");
    return silent("token_reused");
  }

  const validation = validateLead({
    name: fields[FIELD.name],
    organization: fields[FIELD.organization],
    role: fields[FIELD.role],
    email: fields[FIELD.email],
    phone: fields[FIELD.phone],
    municipio: fields[FIELD.municipio],
    needType: fields[FIELD.needType],
    message: fields[FIELD.message],
    consent: fields[FIELD.consent],
  });
  if (!validation.ok) return fail(400, validation.error);
  nonces.add(check.nonce, now);

  const lead = { ...validation.value, page: sanitizePage(fields[FIELD.page]), date: new Date(now) };
  /** @type {Promise<boolean>[]} */
  const deliveries = [];

  if (mail.ready) {
    const message = buildEmail(lead);
    deliveries.push(
      fetchImpl(mail.apiUrl, {
        method: "POST",
        headers: { Authorization: `Bearer ${mail.apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: mail.from, to: [mail.to], reply_to: lead.email, subject: message.subject, text: message.text, html: message.html }),
        signal: AbortSignal.timeout(10_000),
      })
        .then((r) => { if (!r.ok) log(`[contacto] Resend respondió ${r.status}`); return r.ok; })
        .catch(() => { log("[contacto] no se pudo contactar a Resend"); return false; }),
    );
  }
  if (sheet.url) {
    deliveries.push(
      fetchImpl(sheet.url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ secret: sheet.secret, row: buildRows(lead).map(([, value]) => sheetSafe(value)) }),
        signal: AbortSignal.timeout(10_000),
        redirect: "follow",
      })
        .then((r) => { if (!r.ok) log(`[contacto] la hoja respondió ${r.status}`); return r.ok; })
        .catch(() => { log("[contacto] no se pudo escribir en la hoja"); return false; }),
    );
  }

  const results = await Promise.all(deliveries);
  if (!results.some(Boolean)) return fail(503, "send_failed");
  return { status: 200, body: { ok: true }, outcome: results.every(Boolean) ? "sent" : "sent_partial" };
}
