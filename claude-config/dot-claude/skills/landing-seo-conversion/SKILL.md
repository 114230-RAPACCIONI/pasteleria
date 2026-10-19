---
name: landing-seo-conversion
description: Metadatos, datos estructurados, indexabilidad, enlace de pedido por WhatsApp y medición de conversión para la landing de la pastelería. Usala al definir título/descripción, preparar el lanzamiento, o auditar SEO y conversión.
---

# SEO y conversión

## Metadatos (en `index.html`)

- `<title>`: marca + qué es + ciudad si corresponde (≤ 60 caracteres). Hoy es placeholder.
- `<meta name="description">`: qué vende, dónde y cómo pedir (140–160 caracteres).
- `lang="es-AR"`, `theme-color` coherente con la primera escena.
- Open Graph: `og:title`, `og:description`, `og:type`, `og:url`, y **`og:image` 1200×630** con el
  producto real (pendiente: requiere foto). Mismo criterio para `twitter:card`.
- `<link rel="canonical">` con `VITE_SITE_URL` definitiva.

## Datos estructurados (JSON-LD)

Agregar un bloque `application/ld+json` de tipo `Bakery` (subtipo de `LocalBusiness`) **solo con
datos reales**: nombre, URL, teléfono/WhatsApp, dirección o zona de servicio, horarios, redes.
No incluir `aggregateRating`, reseñas ni premios que no existan. Validar con la herramienta de
resultados enriquecidos de Google antes de publicar.

## Indexabilidad

- Todo el texto importante (nombres, descripciones, precios, cómo pedir) debe estar en HTML real,
  no dentro de imágenes ni solo dentro de la animación.
- `public/robots.txt` existe; agregar la línea `Sitemap:` cuando haya dominio y un `sitemap.xml`
  (una sola URL alcanza para una landing).
- Imágenes con `alt` descriptivo; nombres de archivo con palabras reales.

## Conversión: pedido por WhatsApp

- El botón «Pedir por WhatsApp» aparece en cada escena y en el cierre, siempre alcanzable con el
  pulgar en móvil (≥ 44 px de alto).
- El mensaje sale prellenado con producto y formato elegidos (`orderMessage`), para reducir
  fricción. Se arma con `buildWhatsAppUrl`.
- Si `VITE_WHATSAPP_NUMBER` no está configurado, la UI muestra un estado claro de desarrollo;
  **antes de publicar** no puede quedar ese estado visible (ver `docs/PENDING.md`).
- Enlaces que abren pestaña nueva llevan `rel="noopener noreferrer"`.

## Medición (cuando haya dominio)

Evento por clic en pedir con `{ familia, producto, formato }`. Preferir una herramienta liviana
y sin cookies (Plausible, Umami o similar) o GA4 si la persona ya lo usa. Es una decisión a
registrar en `docs/DECISIONS.md`; no se instala nada hasta que se elija.

## Lista previa al lanzamiento

- [ ] Título, descripción y OG con datos reales y `og:image` real.
- [ ] JSON-LD `Bakery` validado.
- [ ] `sitemap.xml` + línea `Sitemap:` en `robots.txt`.
- [ ] Número de WhatsApp real probado desde un celular.
- [ ] Lighthouse móvil: Rendimiento ≥ 90, Accesibilidad = 100, SEO = 100.
- [ ] Sin placeholders `[A DEFINIR]` visibles.
