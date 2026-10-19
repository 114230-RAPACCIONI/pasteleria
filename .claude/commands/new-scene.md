---
description: Agrega una familia de productos (escena) nueva al catálogo y al escenario, con su tema y su transición
argument-hint: <nombre de la familia, ej: cookies>
---

Agregá la familia **$ARGUMENTS** a la landing.

1. Leé `CLAUDE.md`, `.claude/skills/content-config/SKILL.md` y `.claude/skills/scroll-scene/SKILL.md`.
2. Agregá el objeto a `families` en `src/data/products.ts`: `id`, `label`, `headline` (borrador,
   `copyStatus: 'draft'`), `theme` con degradé de tres colores, color de texto y acento, y un
   producto con placeholders `[A DEFINIR]`. No inventes precios ni descripciones.
3. Elegí un degradé que contraste con las familias existentes y verificá el contraste del texto
   (≥ 4.5:1; 3:1 en texto grande). Si no cumple, ajustá `foreground` o los colores.
4. Si ya existe el componente `Stage`, sumá la escena con su propia gramática de entrada/salida,
   distinta de las otras. Si todavía no existe, solo dejá el dato y avisá.
5. Anotá en `docs/PENDING.md` qué datos reales faltan para esa familia (nombre, precios,
   variantes, fotos con las capas necesarias según la skill `asset-pipeline`).
6. Corré `npm run check` y resumí lo que cambió.
