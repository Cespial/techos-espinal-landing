import assert from "node:assert/strict";
import test from "node:test";
import { FIELD } from "../lib/contact/fields.mjs";
import { processSubmission } from "../lib/contact/process.mjs";
import { createRateLimiter } from "../lib/contact/rate-limit.mjs";
import { createNonceStore, issueToken, resolveSecret } from "../lib/contact/token.mjs";
import { validateLead } from "../lib/contact/validate.mjs";
import { sheetSafe } from "../lib/contact/email.mjs";

const ENV = { RESEND_API_KEY: "re_test", CONTACT_TO: "destino@example.com", CONTACT_FROM: "Formulario <f@example.com>", LEADS_SHEET_WEBHOOK: "https://sheet.example/hook", LEADS_SHEET_SECRET: "s", NODE_ENV: "test" };
const NOW = 1_800_000_000_000;

function lead(extra = {}) {
  return {
    [FIELD.name]: "Ana Administradora",
    [FIELD.organization]: "Edificio Prueba P.H.",
    [FIELD.role]: "Administradora",
    [FIELD.email]: "ana@example.com",
    [FIELD.phone]: "300 123 4567",
    [FIELD.municipio]: "Envigado",
    [FIELD.needType]: "Inspección de cubierta con informe",
    [FIELD.message]: "Tres torres, cubierta en losa.",
    [FIELD.consent]: true,
    [FIELD.token]: issueToken(resolveSecret(ENV), NOW - 10_000),
    [FIELD.page]: "/copropiedades",
    ...extra,
  };
}

function run(fields, env = ENV, responses = {}) {
  const calls = [];
  const fetchImpl = async (url, init) => {
    calls.push({ url, body: JSON.parse(init.body) });
    return { ok: responses[url] ?? true, status: responses[url] === false ? 500 : 200 };
  };
  return processSubmission({ fields, ip: "1.1.1.1", env, limiter: createRateLimiter(), nonces: createNonceStore(), fetchImpl, now: NOW, log: () => {} }).then((result) => ({ result, calls }));
}

test("una solicitud válida llega al correo y a la hoja", async () => {
  const { result, calls } = await run(lead());
  assert.equal(result.outcome, "sent");
  assert.equal(calls.length, 2);
  const mail = calls.find((c) => c.url.includes("resend"));
  assert.equal(mail.body.to[0], "destino@example.com");
  assert.equal(mail.body.reply_to, "ana@example.com");
  assert.match(mail.body.subject, /Edificio Prueba/);
  const sheet = calls.find((c) => c.url.includes("sheet.example"));
  assert.equal(sheet.body.secret, "s");
  assert.ok(sheet.body.row.includes("ana@example.com") && sheet.body.row.includes("3001234567"));
});

test("si un canal falla, el otro basta; si fallan ambos se informa", async () => {
  const partial = await run(lead(), ENV, { "https://api.resend.com/emails": false });
  assert.equal(partial.result.outcome, "sent_partial");
  const none = await run(lead(), ENV, { "https://api.resend.com/emails": false, "https://sheet.example/hook": false });
  assert.equal(none.result.status, 503);
  assert.equal(none.result.body.error, "send_failed");
});

test("sin correo ni hoja configurados responde not_configured y no entrega", async () => {
  const { result, calls } = await run(lead(), { NODE_ENV: "test" });
  assert.equal(result.body.error, "not_configured");
  assert.equal(calls.length, 0);
});

test("el campo trampa, la marca ausente y la marca demasiado reciente se descartan en silencio", async () => {
  for (const fields of [lead({ [FIELD.honeypot]: "x" }), lead({ [FIELD.token]: "" }), lead({ [FIELD.token]: issueToken(resolveSecret(ENV), NOW - 500) })]) {
    const { result, calls } = await run(fields);
    assert.deepEqual(result.body, { ok: true });
    assert.equal(calls.length, 0);
  }
});

test("una marca solo sirve para un envío", async () => {
  const limiter = createRateLimiter();
  const nonces = createNonceStore();
  const fields = lead();
  let sent = 0;
  const options = { fields, ip: "2.2.2.2", env: ENV, limiter, nonces, fetchImpl: async () => { sent++; return { ok: true, status: 200 }; }, now: NOW, log: () => {} };
  assert.equal((await processSubmission(options)).outcome, "sent");
  assert.equal((await processSubmission(options)).outcome, "token_reused");
  assert.equal(sent, 2);
});

test("la validación exige autorización, correo y teléfono", () => {
  const base = { name: "Ana", organization: "", role: "", email: "ana@example.com", phone: "3001234567", municipio: "", needType: "", message: "", consent: true };
  assert.equal(validateLead(base).ok, true);
  assert.equal(validateLead({ ...base, consent: false }).error, "consent_required");
  assert.equal(validateLead({ ...base, email: "ana@" }).error, "invalid_email");
  assert.equal(validateLead({ ...base, phone: "123" }).error, "invalid_phone");
  assert.equal(validateLead({ ...base, message: "a http://a.co b http://b.co c http://c.co" }).error, "too_many_links");
});

test("el límite por IP corta al sexto envío en diez minutos", async () => {
  const limiter = createRateLimiter();
  const nonces = createNonceStore();
  let last;
  for (let i = 0; i < 6; i++) {
    last = await processSubmission({ fields: lead({ [FIELD.token]: issueToken(resolveSecret(ENV), NOW - 10_000) }), ip: "3.3.3.3", env: ENV, limiter, nonces, fetchImpl: async () => ({ ok: true, status: 200 }), now: NOW, log: () => {} });
  }
  assert.equal(last.body.error, "rate_limited");
});

test("los valores que parecen fórmula llegan a la hoja como texto", async () => {
  assert.equal(sheetSafe("=HYPERLINK(\"http://x\")"), "'=HYPERLINK(\"http://x\")");
  assert.equal(sheetSafe("+573001234567"), "'+573001234567");
  assert.equal(sheetSafe("Edificio Prueba"), "Edificio Prueba");
  const { calls } = await run(lead({ [FIELD.name]: "=cmd|x", [FIELD.phone]: "+57 300 123 4567", [FIELD.message]: "@SUM(A1)" }));
  const row = calls.find((c) => c.url.includes("sheet.example")).body.row;
  assert.ok(row.includes("'=cmd|x") && row.includes("'+573001234567") && row.includes("'@SUM(A1)"));
  assert.ok(row.every((value) => !/^[=+\-@]/.test(value)));
});
