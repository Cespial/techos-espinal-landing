/* El correo que llega al equipo. Todo lo que escribe el visitante pasa por `escapeHtml`. */

export const RESEND_DEFAULT_URL = "https://api.resend.com/emails";

/** @param {unknown} value */
export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Fecha en hora de Bogotá. @param {Date} date */
export function formatBogota(date) {
  return new Intl.DateTimeFormat("es-CO", { timeZone: "America/Bogota", dateStyle: "long", timeStyle: "short" }).format(date);
}

/**
 * Sin `CONTACT_TO` y `CONTACT_FROM` no hay envío por correo: no se inventa un destinatario.
 * @param {Record<string, string | undefined>} env
 */
export function resolveMailConfig(env) {
  const ready = Boolean(env.RESEND_API_KEY && env.CONTACT_TO && env.CONTACT_FROM);
  return {
    ready,
    apiKey: env.RESEND_API_KEY || null,
    to: env.CONTACT_TO || "",
    from: env.CONTACT_FROM || "",
    apiUrl: env.RESEND_API_URL || RESEND_DEFAULT_URL,
  };
}

/**
 * Hoja de cálculo: un webhook de Apps Script que agrega una fila.
 * @param {Record<string, string | undefined>} env
 */
export function resolveSheetConfig(env) {
  return { url: env.LEADS_SHEET_WEBHOOK || null, secret: env.LEADS_SHEET_SECRET || "" };
}

/** @param {import("./validate.mjs").LeadInput & { page: string, date: Date }} input */
export function buildRows({ name, organization, role, email, phone, municipio, needType, message, page, date }) {
  return [
    ["Fecha (hora de Bogotá)", formatBogota(date)],
    ["Nombre", name],
    ["Edificio o empresa", organization || "No indicado"],
    ["Cargo", role || "No indicado"],
    ["Correo", email],
    ["Teléfono", phone],
    ["Municipio", municipio || "No indicado"],
    ["Necesidad", needType || "No indicada"],
    ["Página", page || "sin dato"],
    ["Detalle", message || "Sin detalle"],
  ];
}

/** @param {import("./validate.mjs").LeadInput & { page: string, date: Date }} input */
export function buildEmail(input) {
  const rows = buildRows(input);
  const subject = ["Solicitud espinalservicios.com", input.organization || input.name, input.needType].filter(Boolean).join(" · ");
  const text = [...rows.map(([label, value]) => `${label}: ${value}`), "", "Responde a este correo para escribirle directamente."].join("\n");
  const html = [
    '<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:#17232B">',
    '<table cellpadding="5" cellspacing="0" style="border-collapse:collapse">',
    ...rows.map(
      ([label, value]) =>
        `<tr><td style="color:#5C646B;vertical-align:top"><strong>${escapeHtml(label)}</strong></td><td style="white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
    ),
    "</table>",
    '<p style="margin-top:16px;color:#5C646B;border-left:3px solid #B94B24;padding-left:12px">Responde a este correo para escribirle directamente.</p>',
    "</div>",
  ].join("");
  return { subject, text, html };
}

/**
 * Valor seguro para una hoja de cálculo: un texto que empieza por =, +, -, @,
 * tabulador o retorno se interpretaría como fórmula. El apóstrofo inicial lo
 * fuerza a texto.
 * @param {unknown} value
 */
export function sheetSafe(value) {
  const text = String(value ?? "");
  return /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
}
