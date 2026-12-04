/** Tarjeta social con foto para WhatsApp y redes: node scripts/render-photo-og.mjs
 * Todo el contenido vive en el cuadrado central (630 px) porque WhatsApp recorta la
 * imagen a cuadrado en respuestas y vistas pequeñas. Letra grande: la tarjeta se ve a
 * unos 300 px de ancho en el teléfono. JPEG por debajo de 300 kB para que cargue siempre.
 * La foto es material de archivo (public/media/CREDITOS.md); no se rotula como trabajo propio.
 */
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import React from "react";
import { ImageResponse } from "next/og.js";
import sharp from "sharp";

const root = process.cwd();
const W = 1200;
const H = 630;
const BRAND = "#B94B24";
// Mismo armado del logo que components/og/shared.tsx: maestro compacto + «SERVICIOS».
const LOGO = { width: 385, height: 88, wordmarkOffset: 111.84 }; // lib/brand-layout.ts
const OUTPUT = "public/og/og-portada-v2.jpg";

const CARD = {
  photo: "public/media/hero-poster.jpg",
  title: "Cubiertas y\nmantenimiento",
  subtitle: "Edificios, empresas y hogares",
  place: "Medellín y Valle de Aburrá",
};

const h = React.createElement;
const [m600, m800, logoSvg, photo] = await Promise.all([
  readFile(resolve(root, "assets/fonts/manrope-600.woff")),
  readFile(resolve(root, "assets/fonts/manrope-800.woff")),
  readFile(resolve(root, "public/brand/espinal-compact-white.svg")),
  // Un poco más oscura y menos saturada para que el texto blanco mande.
  sharp(resolve(root, CARD.photo)).resize(W, H, { fit: "cover", position: "centre" }).modulate({ saturation: 0.9 }).jpeg({ quality: 92 }).toBuffer(),
]);

const logoHeight = 84;
const logoScale = logoHeight / LOGO.height;
const frame = h(
  "div",
  { style: { width: W, height: H, display: "flex", position: "relative", fontFamily: "Manrope", color: "#FFFFFF" } },
  h("img", { src: `data:image/jpeg;base64,${photo.toString("base64")}`, width: W, height: H, style: { position: "absolute", left: 0, top: 0, width: W, height: H } }),
  h("div", { style: { position: "absolute", left: 0, top: 0, width: W, height: H, display: "flex", background: "linear-gradient(180deg, rgba(14,22,27,0.80) 0%, rgba(14,22,27,0.66) 45%, rgba(14,22,27,0.86) 100%)" } }),
  h("div", { style: { position: "absolute", left: 0, top: 0, width: W, height: 10, display: "flex", background: BRAND } }),
  h(
    "div",
    { style: { position: "absolute", left: 0, top: 0, width: W, height: H, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "34px 0 24px" } },
    h(
      "div",
      { style: { display: "flex", flexDirection: "column", width: LOGO.width * logoScale } },
      h("img", { src: `data:image/svg+xml;base64,${logoSvg.toString("base64")}`, width: LOGO.width * logoScale, height: logoHeight }),
      h("div", { style: { display: "flex", marginTop: 6, marginLeft: LOGO.wordmarkOffset * logoScale, fontSize: 21, fontWeight: 800, letterSpacing: "0.2em" } }, "SERVICIOS"),
    ),
    h("div", { style: { display: "flex", marginTop: 30, whiteSpace: "pre-wrap", textAlign: "center", fontSize: 78, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.04 } }, CARD.title),
    h("div", { style: { display: "flex", marginTop: 24, fontSize: 36, fontWeight: 600, color: "#F2ECE5" } }, CARD.subtitle),
    h(
      "div",
      { style: { display: "flex", alignItems: "center", marginTop: 30, padding: "12px 28px", borderRadius: 999, background: BRAND, fontSize: 30, fontWeight: 800 } },
      CARD.place,
    ),
  ),
);

const response = new ImageResponse(frame, {
  width: W,
  height: H,
  fonts: [
    { name: "Manrope", data: m600, weight: 600, style: "normal" },
    { name: "Manrope", data: m800, weight: 800, style: "normal" },
  ],
});
const jpeg = await sharp(Buffer.from(await response.arrayBuffer())).jpeg({ quality: 84, mozjpeg: true, chromaSubsampling: "4:4:4" }).toBuffer();
if (jpeg.length > 300_000) throw new Error(`La tarjeta pesa ${jpeg.length} bytes; WhatsApp puede no mostrarla por encima de 300 kB.`);
await writeFile(resolve(root, OUTPUT), jpeg);
console.log(JSON.stringify({ file: OUTPUT, width: W, height: H, bytes: jpeg.length }, null, 2));
