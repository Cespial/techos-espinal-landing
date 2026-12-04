// Pósteres de un montaje a partir de su primer cuadro.
// Uso: node scripts/hero-posters.mjs <primer-cuadro.jpg> <nombre>   (p. ej. hero-v2)
// Genera public/media/<nombre>-poster.jpg y -poster-{828,1280,1920}.{avif,webp}.
import sharp from "sharp";
import path from "node:path";

const [input, name] = process.argv.slice(2);
if (!input || !name) {
  console.error("Uso: node scripts/hero-posters.mjs <primer-cuadro.jpg> <nombre>");
  process.exit(1);
}
const dir = path.join(process.cwd(), "public/media");
const base = sharp(input).resize(1920, 1080, { fit: "cover" });

await base.clone().jpeg({ quality: 78, mozjpeg: true }).toFile(path.join(dir, `${name}-poster.jpg`));
for (const w of [828, 1280, 1920]) {
  const h = Math.round((w * 9) / 16);
  const img = base.clone().resize(w, h);
  await img.clone().avif({ quality: 50, effort: 6 }).toFile(path.join(dir, `${name}-poster-${w}.avif`));
  await img.clone().webp({ quality: 72 }).toFile(path.join(dir, `${name}-poster-${w}.webp`));
}
console.log(`pósteres de ${name} listos`);
