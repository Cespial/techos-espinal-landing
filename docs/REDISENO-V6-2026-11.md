# Rediseño v6: Espinal Servicios · Cubiertas y mantenimiento (29-nov-2026)

## Qué cambió

- Marca: «Espinal Servicios» (antes «Espinal Multiservicios»). Logotipo único en `components/v6/Logo.tsx`.
- Portada nueva, dirigida primero a copropiedades y empresas, con montaje de video.
- Páginas nuevas: `/copropiedades`, `/empresas`, `/hogares` (recibe el H1 y el contenido de la portada anterior) y `/contacto`.
- Sistema visual en `app/v6.css` y `components/v6/`: bandas oscuras y claras, Manrope, titulares en peso ligero con una palabra en acento.
- Las 73 páginas existentes conservan dirección, título, descripción, H1 y contenido. Cambian cabecera, pie, hero y banda de cierre.
- Formulario de solicitud en `/api/contacto`: correo por Resend y fila en una hoja de Google.

## Reglas que se mantienen

- El video y las imágenes de `public/media/` son material de archivo con licencia (ver `public/media/CREDITOS.md`). No se presentan como trabajos propios. Las fotos reales entran por `RECENT_WORK` en `lib/owner.ts`.
- Certificaciones, pólizas y años de experiencia se publican solo al encender la bandera correspondiente en `lib/company.ts`.
- Razón social y NIT se muestran en el pie solo cuando existan las variables `NEXT_PUBLIC_RAZON_SOCIAL` y `NEXT_PUBLIC_NIT`.
- Sin precios en las páginas empresariales.

## Para activar el formulario

1. Crear la cuenta de Resend, verificar el dominio y definir en Vercel `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` y `CONTACT_FORM_SECRET`.
2. Hoja de Google: publicar un Apps Script como aplicación web que reciba `{ secret, row }` por POST, valide `secret` y haga `appendRow(row)`. Los valores que podrían leerse como fórmula llegan con un apóstrofo inicial. Definir `LEADS_SHEET_WEBHOOK` y `LEADS_SHEET_SECRET`.
3. Columnas de la hoja, en orden: fecha, nombre, edificio o empresa, cargo, correo, teléfono, municipio, necesidad, página, detalle.

Mientras no haya ningún canal configurado, el formulario muestra el enlace a WhatsApp.

## Verificación

```
npm run lint && npm run build && node --test scripts/*.test.mjs
npx next start -p 3077 &
node scripts/seo-diff.mjs compare docs/seo/baseline-2026-11-29.json
node scripts/check-brand.mjs http://127.0.0.1:3077
BASE_URL=http://127.0.0.1:3077 node scripts/check-seo.mjs
```

Resultado del 29-nov: 31 pruebas pasan; `seo-diff` muestra solo el cambio de marca en títulos, descripciones y un H1, más el título, la descripción y el H1 nuevos de `/`; 81 URLs en el sitemap sin errores.

## Pendiente

- Reemplazar el material de archivo por fotos y videos reales.
- Revisión en teléfono real: la captura automática no baja de 500 px de ancho.
- Tras publicar: cambiar el nombre en la ficha de Google y revisar Search Console a las 2 y 4 semanas.
