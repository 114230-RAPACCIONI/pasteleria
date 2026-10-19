---
name: scroll-scene
description: Cómo construir el escenario fijo con scroll de la landing (GSAP + ScrollTrigger): una escena por familia de producto, tema por variables CSS, entrada/salida del producto, versión móvil y movimiento reducido. Usala al crear o modificar cualquier animación ligada al scroll.
---

# Escenario fijo con scroll

## Cuándo usarla

Al crear el componente `Stage`, agregar una escena (familia) o cambiar una transición. No sirve
para microinteracciones de hover ni para animaciones que no dependen del scroll.

## Modelo mental

Un solo contenedor **fijado** (`pin`) durante N pantallas de scroll. Dentro, las escenas están
**superpuestas en el mismo lugar**. Una timeline con `scrub` hace que una salga y la siguiente
entre. La interfaz (menú, progreso, botón de pedir, posición de nombre/producto/precio) **no se
mueve**; cambia el contenido y el tema.

```
<section data-stage>            ← pin + timeline
  <div data-scene="tortas">     ← position:absolute; inset:0 (todas superpuestas)
  <div data-scene="alfajores">
  <div data-scene="pepas">
  <nav/progreso/miniatura "siguiente">   ← fijos, solo cambian de valor
</section>
```

## Pasos

1. **Datos primero.** Las escenas se generan desde `families` (`src/data/products.ts`). El
   componente recibe datos, no los define.
2. **Tema por variables.** El contenedor expone `--scene-from/mid/to`, `--scene-fg`,
   `--scene-accent`, `--scene-accent-fg` (ver `src/styles/tokens.css`). La timeline interpola
   esas variables entre escenas con `gsap.to(stage, { '--scene-mid': next.gradient[1], ... })`.
   El degradé final se arma con `var(--scene-bg)`; no animes `background` directamente.
3. **Registro y limpieza.** `gsap.registerPlugin(ScrollTrigger)` una sola vez. Todo dentro de
   `gsap.context(() => { ... }, rootRef)` y `ctx.revert()` al desmontar (seguro en StrictMode).
4. **Timeline.** `scrollTrigger: { trigger, start: 'top top', end: () => '+=' + N * innerHeight,
pin: true, scrub: 0.6, anticipatePin: 1 }`. Una etiqueta por escena; la duración de cada
   tramo es igual para que la barra de progreso sea lineal.
5. **Gramática por escena.** Misma estructura, distinto gesto: p. ej. tortas = la porción se
   acerca y la torta gira; alfajores = entra desde un costado con máscara; pepas = piezas
   flotando con rotación. Elegí dos o tres momentos fuertes, no animes todo.
6. **Solo `transform` y `opacity`** (`x`, `y`, `scale`, `rotate`, `autoAlpha`). Evitá animar
   `width`, `top`, `box-shadow` pesados o filtros grandes.
7. **Progreso y «Siguiente».** Se derivan de `self.progress` de la timeline, no de estado de
   React que cambie en cada frame (usá refs o `gsap.quickSetter`).

## Movimiento reducido y móvil

- Si `useReducedMotion()` es `true`, **no crear** la timeline: renderizar las escenas apiladas,
  una debajo de otra, completas y legibles.
- En pantallas angostas (`gsap.matchMedia` con `(max-width: 767px)`) usar una versión
  simplificada: sin pin largo; escenas apiladas con una transición corta de opacidad/posición.
- El contenido siempre debe existir en el DOM y ser legible por teclado y lector de pantalla,
  incluso si la animación no corre. El orden del DOM es el orden de lectura.

## Lista de verificación (antes de dar por terminada la escena)

- [ ] `npm run check` pasa.
- [ ] Probado a 390 px y 1440 px.
- [ ] Probado con «reducir movimiento» activado en el sistema.
- [ ] Sin fugas: navegar/recargar en dev (StrictMode) no duplica triggers.
- [ ] El scroll nativo no queda bloqueado ni salta al terminar el pin.
- [ ] Los colores salen de `products.ts`, no están escritos en la timeline.
- [ ] Contraste del texto sobre el degradé en el punto más claro de cada escena.

## Errores típicos

- Crear el trigger fuera de `gsap.context` → se duplica en StrictMode.
- Animar `background` con strings de degradé → parpadeos; usar variables.
- Medir alturas antes de que carguen las fuentes/imágenes → `ScrollTrigger.refresh()` al cargar.
- Dejar `position: fixed` en vez de `pin` → rompe el scroll en iOS.
