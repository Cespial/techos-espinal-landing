import { resolveMailConfig, resolveSheetConfig } from "@/lib/contact/email.mjs";
import { issueToken, resolveSecret } from "@/lib/contact/token.mjs";

/*
 * GET /api/contacto/token: la marca de tiempo firmada que el formulario
 * adjunta al enviar. Se pide al primer foco, no al cargar la página.
 * Sin correo ni hoja configurados responde 503 y el formulario ofrece WhatsApp.
 */
export const dynamic = "force-dynamic";

export function GET() {
  const headers = { "Cache-Control": "no-store" };
  const secret = resolveSecret(process.env);
  const configured = resolveMailConfig(process.env).ready || Boolean(resolveSheetConfig(process.env).url);
  if (!configured || !secret) {
    return Response.json({ ok: false, error: "not_configured" }, { status: 503, headers });
  }
  return Response.json({ ok: true, token: issueToken(secret) }, { headers });
}
