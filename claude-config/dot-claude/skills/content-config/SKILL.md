---
name: content-config
description: Cómo editar el catálogo (familias, productos, variantes, precios, formatos), los temas por escena y los datos del negocio (WhatsApp, marca, URL) sin tocar componentes. Usala cuando la persona entregue nombres, precios, textos o enlaces reales.
---

# Contenido y configuración

## Principio

Los componentes **no contienen datos comerciales**. Todo lo que puede cambiar vive en dos lugares:

| Qué                                                     | Dónde                                                            |
| ------------------------------------------------------- | ---------------------------------------------------------------- |
| Familias, productos, variantes, precios, formatos, tema | `src/data/products.ts`                                           |
| Marca, número de WhatsApp, URL del sitio, Instagram     | variables `VITE_*` (`.env.local`) leídas en `src/config/site.ts` |

## Cuando llegan datos reales

1. Reemplazá el placeholder correspondiente en `src/data/products.ts`. Tipos:
   - `price`: número en pesos argentinos o `null` si no está definido (la UI muestra `$ [PRECIO]`).
   - `formats`: lista de formatos reales (Entera, Porción, Unidad, Caja…).
   - `variants`: `{ id, label, swatch }`; el `swatch` es el color del puntito, sacado de la foto real.
   - `copyStatus`: pasar a `'approved'` **solo** cuando la persona aprobó el titular.
2. Datos del negocio: copiá `.env.example` a `.env.local` y completá. Nunca subas `.env.local`.
   Recordá que todo `VITE_*` es público.
3. Quitá el ítem correspondiente de `docs/PENDING.md` y, si cambió una decisión, de
   `docs/DECISIONS.md`.
4. Corré `npm run check`.

## Reglas

- No inventes precios, descripciones, ingredientes, horarios, zonas de entrega ni testimonios.
  Si falta algo, dejá `[A DEFINIR]` visible y registralo en `docs/PENDING.md`.
- Agregar una familia = agregar un objeto a `families` con su `theme`; el escenario la toma sola.
  Verificá el contraste del texto sobre el degradé nuevo (≥ 4.5:1; 3:1 en texto grande).
- El enlace de pedido se arma siempre con `buildWhatsAppUrl` y `orderMessage` (`src/lib/whatsapp.ts`).
  No construyas URLs de `wa.me` a mano.
- Si el catálogo crece mucho o lo edita otra persona, evaluar un CMS (anotarlo en
  `docs/DECISIONS.md`); no antes.
