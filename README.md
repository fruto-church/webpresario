# Webpresario (webpresario.co)

Prompts en español y guías para que dueños de negocios hispanos creen su web con IA. Puerta de entrada a ForgeFlow.

## Tecnología
- Next.js 15 (App Router), contenido estático. Despliegue en Vercel.
- Canónica: `https://webpresario.co` (sin www; `www` redirige a la versión sin www).
- Sitemap y robots automáticos: `app/sitemap.ts`, `app/robots.ts`.

## Dónde está cada cosa
- `lib/sectors.ts`: tipos de negocio y textos de los banners de ForgeFlow.
- `lib/prompts.ts`: los 20 prompts (texto, intro y consejos).
- `content/guias/*.md`: guías en Markdown (frontmatter con fechas entre comillas).
- `public/ejemplos/`: ejemplos HTML (generados con `node scripts/build-ejemplos.mjs`).
- `public/previews/`: capturas de los ejemplos en JPG (Open Graph y JSON-LD) y WebP (las que se muestran en la página), generadas con `node scripts/capturar-previews.cjs` (requiere Playwright).
- `lib/site.ts`: URL, enlaces UTM a ForgeFlow, responsable legal (`OPERADOR`) y correo de contacto (`CONTACT_EMAIL`).

## Añadir una guía
Crea `content/guias/<slug>.md` con:
```
---
title: "Título SEO"
h1: "Titular visible"
description: "Meta descripción"
date: "AAAA-MM-DD"
sector: "restaurantes"   # opcional: elige el banner de ForgeFlow
---
```
El índice de guías y el sitemap se actualizan solos.

## Desarrollo
```
npm ci
npm run build && npm start
```

## Pendiente antes o después del lanzamiento
- Confirmar `OPERADOR` y poner `CONTACT_EMAIL` en `lib/site.ts`.
- Google Search Console: verificar el dominio y enviar `https://webpresario.co/sitemap.xml`.
- AdSense: cuando se active, actualizar `/privacidad` y añadir `public/ads.txt` con el ID de editor.
