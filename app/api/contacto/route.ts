import { LIMITS } from "@/lib/contact/fields.mjs";
import { processSubmission } from "@/lib/contact/process.mjs";
import { clientIp, createRateLimiter } from "@/lib/contact/rate-limit.mjs";
import { createNonceStore } from "@/lib/contact/token.mjs";

/*
 * POST /api/contacto: recibe la solicitud en JSON y la entrega por correo y a
 * la hoja de cálculo. Runtime Node (usa `node:crypto`).
 */
export const dynamic = "force-dynamic";

// Por instancia: ver los comentarios en rate-limit.mjs y token.mjs.
const limiter = createRateLimiter();
const nonces = createNonceStore();
const noStore = { "Cache-Control": "no-store" };

function json(status: number, body: unknown) {
  return Response.json(body, { status, headers: noStore });
}

/**
 * Lee el cuerpo con tope real: exige Content-Length, lo rechaza si declara de
 * más y corta la lectura en cuanto los bytes recibidos pasan de `bodyMax`.
 */
async function readCapped(request: Request): Promise<Uint8Array | null> {
  const declared = request.headers.get("content-length");
  if (declared === null || !/^\d+$/.test(declared) || Number(declared) > LIMITS.bodyMax) return null;
  if (!request.body) return new Uint8Array();
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > LIMITS.bodyMax) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return bytes;
}

export async function POST(request: Request) {
  const contentType = (request.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json") return json(415, { ok: false, error: "unsupported_media_type" });
  const bytes = await readCapped(request);
  if (!bytes) return json(413, { ok: false, error: "payload_too_large" });

  let fields: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(new TextDecoder().decode(bytes));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("shape");
    fields = parsed as Record<string, unknown>;
  } catch {
    return json(400, { ok: false, error: "invalid_body" });
  }

  const result = await processSubmission({
    fields,
    ip: clientIp(request.headers),
    env: process.env,
    limiter,
    nonces,
    fetchImpl: (url: string, init: RequestInit) => fetch(url, init),
  });
  return json(result.status, result.body);
}
