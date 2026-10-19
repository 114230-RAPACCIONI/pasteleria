---
name: asset-pipeline
description: Cómo preparar, nombrar, optimizar y referenciar las fotos de producto (recortes con transparencia) y los placeholders de la landing. Usala cuando lleguen fotos nuevas, al pedir una lista de fotos a sacar, o al conectar una imagen a un producto.
---

# Pipeline de imágenes de producto

## Cuándo usarla

- Cuando la persona va a sacar o ya tiene fotos y hay que definir encuadres.
- Cuando llega un archivo nuevo y hay que optimizarlo y conectarlo a `src/data/products.ts`.
- Cuando una animación necesita capas separadas (por ejemplo, torta entera y porción).

## Lo que necesita cada escena

| Familia   | Imágenes recortadas (PNG/WebP con transparencia)                    |
| --------- | ------------------------------------------------------------------- |
| Tortas    | Torta entera + porción cortada con el interior visible (dos capas)  |
| Alfajores | Uno entero + uno partido al medio con el relleno visible            |
| Pepas     | Varias piezas sueltas + una partida + migas (capas para que floten) |

Detalle útil para el recorte y el movimiento: misma iluminación y dirección de sombra en todas,
fondo liso y contrastante, foto cenital o a 30–45°, flash directo sutil, resolución mínima
2000 px en el lado largo. Sacar cada pieza por separado si va a flotar o girar.

## Convenciones

- Originales pesados: `assets-src/` (ignorado por git, no se versiona).
- Optimizados: `src/assets/products/<familia>/<producto>-<capa>.webp`
  (ej: `tortas/torta-1-entera.webp`, `tortas/torta-1-porcion.webp`).
- Nombres en minúscula, sin espacios ni acentos, con guiones.
- Tamaños: generar 800 y 1600 px de ancho; usar `srcset`/`sizes`. Siempre `width` y `height`.
- Formato: WebP con alpha (calidad ~82). AVIF como mejora opcional con fallback.
- Peso objetivo: ≤ 150 KB por capa en 800 px; la primera pantalla prioriza (`fetchpriority`).
- Cada imagen necesita `alt` descriptivo y corto («Torta de chocolate con frambuesas») o
  `alt=""` si es puramente decorativa.

## Cómo conectar una imagen

1. Dejar el archivo optimizado en la ruta de arriba.
2. En `src/data/products.ts`, completar `image` del producto con la ruta relativa a
   `src/assets/products`. Mientras sea `null`, la UI muestra un placeholder identificado
   («FOTO REAL · …»), nunca una imagen de stock disfrazada de producto real.
3. Nada de fotos de internet ni generadas con IA presentadas como el producto real del negocio.

## Herramientas

Preferir lo que ya está en la máquina (macOS: `sips`, o `cwebp`/`sharp` si se instalan). No
agregar dependencias de proyecto solo para procesar imágenes una vez; si el volumen lo justifica,
proponer un script en `scripts/` y registrarlo en `docs/DECISIONS.md`.
