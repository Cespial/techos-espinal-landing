"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { COVERAGE_AREAS } from "@/lib/coverage-areas";
import { buildWaLink } from "@/lib/conversion";
import { CONTACT_ENDPOINT, CONTACT_TOKEN_ENDPOINT, FIELD, LIMITS, NEED_TYPES } from "@/lib/contact/fields.mjs";
import { trackLeadForm, type PageType } from "@/lib/tracking";

type Props = { pageType: PageType; audience?: "copropiedad" | "empresa" | "general"; defaultNeed?: string };
type Status = { kind: "idle" } | { kind: "sending" } | { kind: "ok" } | { kind: "error"; message: string; fallback: boolean };

const ERRORS: Record<string, string> = {
  invalid_name: "Escribe tu nombre completo.",
  invalid_email: "Revisa el correo: parece incompleto.",
  invalid_phone: "Revisa el teléfono: debe tener al menos 7 dígitos.",
  invalid_organization: "El nombre del edificio o la empresa es demasiado largo.",
  invalid_message: "El detalle es demasiado largo.",
  too_many_links: "El detalle tiene demasiados enlaces.",
  consent_required: "Marca la casilla de autorización para poder responderte.",
  rate_limited: "Recibimos varias solicitudes seguidas desde tu conexión. Intenta más tarde o escríbenos por WhatsApp.",
};

const ORG_LABEL = { copropiedad: "Edificio o conjunto", empresa: "Empresa o institución", general: "Edificio o empresa" } as const;

/**
 * Formulario de solicitud. Envía a /api/contacto (correo y hoja de cálculo).
 * Si el servidor no tiene canal configurado o falla, ofrece WhatsApp con los
 * mismos datos de contexto, para que ninguna solicitud se pierda.
 */
export default function LeadForm({ pageType, audience = "general", defaultNeed = NEED_TYPES[0] }: Props) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const token = useRef<string | null>(null);
  const tokenRequest = useRef<Promise<void> | null>(null);
  const unavailable = useRef(false);

  function requestToken() {
    if (token.current || tokenRequest.current) return;
    tokenRequest.current = fetch(CONTACT_TOKEN_ENDPOINT)
      .then(async (response) => {
        const data = (await response.json()) as { ok: boolean; token?: string };
        if (data.ok && data.token) token.current = data.token;
        else unavailable.current = true;
      })
      .catch(() => {
        unavailable.current = true;
      });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const organization = String(data.get(FIELD.organization) ?? "").trim();
    const waFallback = buildWaLink({ intent: "empresa", context: organization || undefined });

    setStatus({ kind: "sending" });
    requestToken();
    await tokenRequest.current;
    if (unavailable.current || !token.current) {
      setStatus({ kind: "error", fallback: true, message: waFallback });
      return;
    }
    // El servidor exige que la marca tenga unos segundos: quien llena un formulario los tarda.
    const body: Record<string, unknown> = { [FIELD.token]: token.current, [FIELD.page]: window.location.pathname };
    for (const key of [FIELD.name, FIELD.organization, FIELD.role, FIELD.email, FIELD.phone, FIELD.municipio, FIELD.needType, FIELD.message, FIELD.honeypot]) {
      body[key] = String(data.get(key) ?? "");
    }
    body[FIELD.consent] = data.get(FIELD.consent) === "on";

    try {
      const response = await fetch(CONTACT_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const result = (await response.json()) as { ok: boolean; error?: string };
      if (result.ok) {
        trackLeadForm({ source: "lead_form", page_type: pageType, linea: "general", municipio: "general" });
        form.reset();
        token.current = null;
        tokenRequest.current = null;
        setStatus({ kind: "ok" });
        return;
      }
      const known = result.error ? ERRORS[result.error] : undefined;
      setStatus(known ? { kind: "error", fallback: false, message: known } : { kind: "error", fallback: true, message: waFallback });
    } catch {
      setStatus({ kind: "error", fallback: true, message: waFallback });
    }
  }

  return (
    <form className="v-form" onSubmit={onSubmit} onFocus={requestToken} noValidate={false}>
      <div className="v-form__row">
        <div className="v-field">
          <label htmlFor="lf-name">Nombre</label>
          <input id="lf-name" name={FIELD.name} autoComplete="name" required minLength={LIMITS.nameMin} maxLength={LIMITS.nameMax} />
        </div>
        <div className="v-field">
          <label htmlFor="lf-org">{ORG_LABEL[audience]}</label>
          <input id="lf-org" name={FIELD.organization} autoComplete="organization" maxLength={LIMITS.organizationMax} />
        </div>
      </div>
      <div className="v-form__row">
        <div className="v-field">
          <label htmlFor="lf-email">Correo</label>
          <input id="lf-email" name={FIELD.email} type="email" autoComplete="email" required maxLength={LIMITS.emailMax} />
        </div>
        <div className="v-field">
          <label htmlFor="lf-phone">Teléfono</label>
          <input id="lf-phone" name={FIELD.phone} type="tel" autoComplete="tel" inputMode="tel" required maxLength={LIMITS.phoneMax + 6} />
        </div>
      </div>
      <div className="v-form__row">
        <div className="v-field">
          <label htmlFor="lf-role">Cargo</label>
          <input id="lf-role" name={FIELD.role} autoComplete="organization-title" placeholder="Administrador, jefe de mantenimiento…" maxLength={LIMITS.roleMax} />
        </div>
        <div className="v-field">
          <label htmlFor="lf-city">Municipio</label>
          <select id="lf-city" name={FIELD.municipio} defaultValue="Medellín">
            {COVERAGE_AREAS.map((area) => (
              <option key={area.slug} value={area.name}>{area.name}</option>
            ))}
            <option value="Otro">Otro</option>
          </select>
        </div>
      </div>
      <div className="v-field">
        <label htmlFor="lf-need">¿Qué necesitas?</label>
        <select id="lf-need" name={FIELD.needType} defaultValue={defaultNeed}>
          {NEED_TYPES.map((need) => (
            <option key={need} value={need}>{need}</option>
          ))}
        </select>
      </div>
      <div className="v-field">
        <label htmlFor="lf-detail">Detalle (opcional)</label>
        <textarea id="lf-detail" name={FIELD.message} maxLength={LIMITS.messageMax} placeholder="Tipo de cubierta, número de torres o área aproximada, qué está pasando." />
      </div>
      <div className="v-hp" aria-hidden="true">
        <label htmlFor="lf-ref">No llenar</label>
        <input id="lf-ref" name={FIELD.honeypot} tabIndex={-1} autoComplete="off" />
      </div>
      <label className="v-consent">
        <input type="checkbox" name={FIELD.consent} required />
        <span>
          Autorizo el tratamiento de mis datos para responder esta solicitud, según la{" "}
          <Link href="/privacidad">política de privacidad</Link>.
        </span>
      </label>
      <div className="v-actions">
        <button type="submit" className="v-btn v-btn--accent" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Enviando" : "Enviar solicitud"}
        </button>
      </div>
      <div role="status" aria-live="polite">
        {status.kind === "ok" && (
          <p className="v-form__status v-form__status--ok">Recibimos tu solicitud. Te respondemos en horario laboral para acordar la visita.</p>
        )}
        {status.kind === "error" && !status.fallback && <p className="v-form__status v-form__status--error">{status.message}</p>}
        {status.kind === "error" && status.fallback && (
          <p className="v-form__status v-form__status--error">
            No pudimos enviar el formulario en este momento.{" "}
            <a href={status.message} target="_blank" rel="noreferrer noopener">Escríbenos por WhatsApp</a> y te atendemos igual.
          </p>
        )}
      </div>
    </form>
  );
}
