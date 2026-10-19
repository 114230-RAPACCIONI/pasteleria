# Yins — landing de pastelería

Landing comercial de **Yins**, pastelería argentina (18 productos agrupados en 4 familias: tortas, tartas, galletitas y alfajores, budines y muffins; ver `src/data/products.ts`). Objetivo doble: marca
memorable y pedidos directos por WhatsApp. No es una web de e-commerce ni una plantilla.

Contexto completo del concepto, referencias y decisiones abiertas: `docs/design-brief.md`.
Decisiones técnicas y su porqué: `docs/DECISIONS.md`. Pendientes que dependen de la persona
dueña del proyecto: `docs/PENDING.md`.

> Si no existe la carpeta `.claude/`, correr `bash scripts/install-claude-config.sh` (ver
> `docs/PENDING.md`): ahí se activan los agentes, skills, comandos y el hook descritos abajo.

## Concepto en 30 segundos

Un **escenario fijo que se transforma con el scroll**: cada familia de producto es un universo
(degradé, producto, titular, precio y variantes) que entra mientras el anterior sale, sobre una
**interfaz que no se mueve de lugar**:

- Izquierda: flechas, titular, texto corto, botón «Pedir por WhatsApp».
- Centro: nombre gigante translúcido detrás + producto (torta entera atrás, porción adelante).
- Derecha: variantes en puntitos, precio, formato.
- Fijos: menú en píldora, botón Pedir, progreso, miniatura «Siguiente».

Referencias visuales: ventana redondeada sobre degradé, producto central, nombre gigante detrás.
Los mockups aprobados están en el lienzo de diseño de la conversación original (ver docs).

## Stack

React 19 + Vite + TypeScript estricto · GSAP + ScrollTrigger · CSS plano con variables (sin
Tailwind) · Vitest · ESLint 10 (+ jsx-a11y) · Prettier. Sin backend. Pedido = enlace `wa.me`.

## Comandos

| Comando            | Qué hace                                                                    |
| ------------------ | --------------------------------------------------------------------------- |
| `npm run dev`      | Servidor de desarrollo (http://localhost:5173)                              |
| `npm run check`    | Lint + formato + tipos + tests + build. **Antes de cerrar cualquier tarea** |
| `npm run lint:fix` | Arregla lo que ESLint pueda                                                 |
| `npm run format`   | Prettier sobre todo el repo                                                 |
| `npm test`         | Vitest una vez (`test:watch` para modo continuo)                            |

Slash commands del proyecto: `/check`, `/new-scene`, `/audit` (ver `.claude/commands/`).

## Estructura

```
src/config/     datos del negocio desde variables de entorno (site.ts)
src/data/       catálogo tipado: familias, productos, variantes, temas (products.ts)
src/lib/        funciones puras y testeadas (whatsapp.ts)
src/hooks/      hooks reutilizables (useReducedMotion)
src/components/ componentes visuales (se crean con la landing; sin datos hardcodeados)
src/styles/     tokens.css (variables por escena) y global.css
src/assets/     imágenes optimizadas (ver skill asset-pipeline)
docs/           brief, decisiones, pendientes, guía del entorno
```

## Reglas del proyecto

1. **Contenido separado de la presentación.** Nombres, precios, variantes, enlaces y textos
   comerciales viven en `src/data/` y `src/config/`. Un componente jamás tiene un precio escrito.
2. **No inventar información comercial**: precios, premios, testimonios, ingredientes, horarios,
   zonas de entrega. Lo desconocido se muestra como `[A DEFINIR]` y se anota en `docs/PENDING.md`.
3. **Anti-plantilla.** Prohibido: hero convencional con foto a la derecha, grilla de tres tarjetas
   con iconos, «Nuestra historia / valores», frases como «hecho con amor» o «experiencia única»,
   gradientes decorativos sin función, glassmorphism genérico. Cada escena aporta una idea visual.
   Si una decisión de diseño sirve igual para una cafetería o una tienda de ropa, se cuestiona.
4. **Movimiento con propósito.** Dos o tres momentos de alto impacto, bien ejecutados. Scroll
   nativo (no secuestrarlo). Toda animación tiene alternativa con `prefers-reduced-motion`
   (`useReducedMotion`) y versión móvil simplificada. Ver skill `scroll-scene`.
5. **Mobile primero en la validación**: la mayoría del tráfico va a llegar desde Instagram/WhatsApp.
   Toda escena se revisa a 390 px antes de darla por buena. Áreas táctiles ≥ 44 px.
6. **Accesibilidad**: HTML semántico real (`<a>`, `<button>`), contraste ≥ 4.5:1 (3:1 en texto
   grande), foco visible, `alt` útil, orden de lectura lógico aunque el scroll sea coreografiado.
7. **Rendimiento**: imágenes WebP/AVIF con `width`/`height`, `loading` adecuado, GSAP en su chunk,
   sin librerías nuevas sin justificarlas. Objetivo Lighthouse móvil ≥ 90 en Rendimiento, 100 en
   Accesibilidad y SEO.
8. **TypeScript estricto**: sin `any`, sin `// @ts-ignore`. Funciones puras de `src/lib/` con test.
9. **Idioma**: textos de interfaz en español rioplatense; código, nombres y commits en inglés o
   español, pero consistentes dentro de cada archivo.
10. **Secretos**: nada de credenciales en el repo. Lo que empieza con `VITE_` es público.
    `.env.local` no se versiona; `.env.example` sí.

## Calidad: definición de «terminado»

- `npm run check` pasa sin warnings nuevos.
- Revisado a 390 px y 1440 px, con y sin `prefers-reduced-motion`.
- Sin datos comerciales inventados; placeholders registrados en `docs/PENDING.md`.
- Para cambios visuales o de movimiento: pasar por `/audit` o por el agente `quality-auditor`.

## Agentes (`.claude/agents/`)

- `art-director`: dirección visual, identidad, coherencia entre escenas, veto anti-plantilla.
- `motion-engineer`: diseño e implementación de las timelines GSAP/ScrollTrigger.
- `quality-auditor`: accesibilidad, rendimiento, SEO, mobile y conversión (solo lectura).
- `code-reviewer`: revisión de código y convenciones antes de integrar (solo lectura).

## Skills (`.claude/skills/`)

- `scroll-scene`: cómo construir una escena fija con scroll y tema por variables CSS.
- `asset-pipeline`: preparar, nombrar y optimizar fotos recortadas y placeholders.
- `content-config`: cómo editar catálogo, precios y enlaces sin tocar componentes.
- `landing-seo-conversion`: metadatos, datos estructurados, WhatsApp y medición de conversión.

## Herramientas externas

No hay servidores MCP configurados a propósito (ver `docs/DECISIONS.md`). Para revisar el
resultado en un navegador real se usa el navegador integrado de Claude o `npm run dev`.
