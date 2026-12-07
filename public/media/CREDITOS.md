# Créditos del material de video e imagen

Material de archivo de Pexels (licencia Pexels: uso comercial sin atribución obligatoria).
Se usa como ambiente del sitio. **No representa trabajos realizados por Espinal Servicios.**
Las fotos de trabajos propios entran solo por `RECENT_WORK` en `lib/owner.ts`.

Procesado (v2, 29-nov-2026): desde los originales 4K, 1080p a 30 fps sin audio y sin cuadros
repetidos. Las tomas grabadas a 24 o 25 fps se re-temporizan cuadro a cuadro a 30 fps (quedan en
cámara lenta suave de 0,8×) en lugar de duplicar cuadros. Fundido entre tomas (0,4 s en `hero`,
0,6 s en `valle`) y bucle sin costura. Exportado en AV1 (svt, crf 38, tope 1,8 Mbps),
HEVC (x265, crf 26, tope 2 Mbps, hvc1), H.264 (crf 23, tope 2,6 Mbps) y 720p para móvil
(crf 25, tope 0,85 Mbps). Pósteres del primer cuadro con `scripts/hero-posters.mjs`.
Los archivos llevan versión en el nombre (`hero-v2-…`) porque `/media` se sirve con caché inmutable.

## Montaje `hero` (10 tomas de 2,4 s con fundido; 20 s)

1. https://www.pexels.com/video/19582357/ · cubierta de teja de barro, vista cenital
2. https://www.pexels.com/video/19380862/ · aplicación de manto con soplete
3. https://www.pexels.com/video/1249414/ · técnico con arnés
4. https://www.pexels.com/video/6159963/ · impermeabilizante con rodillo
5. https://www.pexels.com/video/20678104/ · plataforma colgante en torre
6. https://www.pexels.com/video/2887457/ · lavado a presión de cubierta
7. https://www.pexels.com/video/3398891/ · cubierta de teja con daños, vista aérea
8. https://www.pexels.com/video/33348513/ · teja y canoa con lluvia
9. https://www.pexels.com/video/3061263/ · cubierta plana, vista aérea
10. https://www.pexels.com/video/7983305/ · tejas de barro en carretilla

## Montaje `valle` (5 tomas de 3,6 s con fundido, Medellín; 15 s)

1. https://www.pexels.com/video/31646890/
2. https://www.pexels.com/video/15099202/
3. https://www.pexels.com/video/40130401/
4. https://www.pexels.com/video/31563421/
5. https://www.pexels.com/video/15834108/

## Imágenes fijas (cuadros de video)

- `card-copropiedades.webp`: https://www.pexels.com/video/35979466/
- `card-empresas.webp`: https://www.pexels.com/video/30984702/
- `card-hogares.webp`: https://www.pexels.com/video/7983011/
- `alturas.webp`: https://www.pexels.com/video/13361431/
- `impermeabilizacion.webp`: https://www.pexels.com/video/6159963/
- `plataforma.webp`: https://www.pexels.com/video/20678104/
- `cubierta-teja.webp`: https://www.pexels.com/video/3398891/
- `og/og-portada-v2.jpg` (tarjeta para WhatsApp y redes, `scripts/render-photo-og.mjs`): primer cuadro del montaje `hero`, https://www.pexels.com/video/19582357/
