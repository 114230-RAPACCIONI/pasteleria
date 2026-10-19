# Decisiones técnicas

Formato: decisión · motivo · alternativa descartada · cuándo revisarla.

## D1. React + Vite + TypeScript, página única

- **Motivo:** es una landing de una sola página con mucha interacción y animación; no necesita
  SSR, rutas ni backend. Vite da desarrollo rápido y un build simple de hostear en cualquier lado.
- **Descartado:** Next.js (peso y complejidad sin beneficio hoy), Astro (excelente para contenido
  estático, pero el escenario con scroll es casi todo una isla interactiva).
- **Revisar si:** se suma blog, catálogo con subpáginas, pagos o panel de administración.

## D2. GSAP + ScrollTrigger para el escenario

- **Motivo:** `pin` + `scrub` + timelines coordinadas (fondo, producto, texto) es justo lo que el
  concepto necesita; es el estándar de este tipo de experiencias y está bien probado en móvil.
- **Descartado:** CSS scroll-driven animations (soporte desigual y control limitado de timeline),
  Framer Motion (menos control fino del `pin`).
- **Regla asociada:** GSAP queda en su propio chunk (`vite.config.ts`, opción `codeSplitting` de
  Vite 8/Rolldown). El chunk recién aparece cuando se importe GSAP (hoy no se usa). La skill
  `scroll-scene` define cómo usarlo sin fugas y con movimiento reducido.

## D3. CSS plano con variables (sin Tailwind)

- **Motivo:** el tema por escena es un conjunto de variables CSS que GSAP interpola; un CSS plano
  con tokens es lo más directo. Menos dependencias y menos clases largas en un diseño muy
  específico.
- **Revisar si:** el equipo prefiere utilidades o la landing crece a muchas pantallas.

## D4. ESLint 10 con un `override` para `eslint-plugin-jsx-a11y`

- **Motivo:** ESLint 9 ya figura como sin soporte, así que se usa la 10. `eslint-plugin-jsx-a11y`
  (la regla de accesibilidad automática) todavía no declara soporte para ESLint 10 en su
  `peerDependencies`, y npm falla por conflicto. Se resolvió con `overrides` en `package.json`
  y se **verificó que funciona**: ante código con `div` clicable, `img` sin `alt` y un hook
  condicional, ESLint 10 reporta los cuatro errores correspondientes.
- **Riesgo:** el plugin no está oficialmente probado con ESLint 10. Si alguna regla de a11y deja de
  detectar errores tras actualizar, la prueba de arriba es la forma de comprobarlo.
- **Revisar si:** `eslint-plugin-jsx-a11y` publica soporte oficial; entonces quitar el `override`.

## D5. Un solo comando de verificación: `npm run check`

- **Motivo:** lint + formato + tipos + tests + build en una orden, la misma que corre el CI
  (`.github/workflows/ci.yml`). Evita «en mi máquina funciona».

## D6. Contenido separado de la presentación

- **Motivo:** el negocio todavía no definió nombres ni precios. Todo dato comercial vive en
  `src/data/` y `src/config/` y los componentes solo lo muestran. Cambiar un precio no toca UI.
- **Regla:** lo desconocido es `null` o `[A DEFINIR]` y se ve a propósito en pantalla.

## D7. Pedido por enlace de WhatsApp, sin backend

- **Motivo:** el objetivo es pedidos directos; `wa.me` con mensaje prellenado no requiere servidor
  ni credenciales. La construcción del enlace es una función pura con tests.
- **Revisar si:** se quiere pago online (Mercado Pago) o carrito.

## D8. Agentes, skills y comandos mínimos y con propósito

- **Agentes (4):** `art-director` (veto anti-plantilla), `motion-engineer` (timelines),
  `quality-auditor` (a11y/perf/SEO/conversión, solo lectura), `code-reviewer` (solo lectura).
  Los revisores no tienen permisos de escritura a propósito.
- **Skills (4):** solo conocimiento que se reutiliza y no cabe en `CLAUDE.md`: escena con scroll,
  pipeline de imágenes, contenido/configuración, SEO y conversión.
- **Comandos (3):** `/check`, `/new-scene`, `/audit`: las tres tareas que se repiten.
- **No creados a propósito:** agentes de UX, SEO y arquitectura separados (los cubren
  `art-director`, `quality-auditor` y `CLAUDE.md`); un agente por tema agregaría ruido.

## D9. Sin servidores MCP configurados

- **Motivo:** ninguno aporta hoy un beneficio concreto que no se resuelva con `npm run dev` y el
  navegador integrado de Claude. Un MCP de navegador (Playwright) tendría sentido para tests
  visuales automatizados, pero requiere instalar navegadores y no hay escenas que probar todavía.
- **Revisar si:** se arma un flujo de capturas por escena a 390 px y 1440 px, o si se integra un
  CMS.

## D10. Hook de formato automático

- **Motivo:** `scripts/hooks/format.mjs` corre Prettier sobre cada archivo que Claude edita, así el
  diff queda limpio y `format:check` no falla por estilo. Usa solo Node y el Prettier local, no
  bloquea nunca y ignora archivos fuera del proyecto.

## D11. Sin `node_modules` ni build en el repositorio entregado

- **Motivo:** el entorno de preparación y tu Mac son plataformas distintas; las dependencias con
  binarios nativos (esbuild, rollup) deben instalarse en tu máquina con `npm install`.
  Se entrega `package-lock.json` para que las versiones sean exactamente las verificadas.

## D12. Configuración de Claude y CI entregados en `claude-config/` + script de instalación

- **Motivo:** las herramientas remotas con las que se preparó el repositorio rechazan escrituras en
  `.claude/` y en `.github/workflows/` (restricción de seguridad deliberada). En lugar de intentar
  rodearla, el contenido quedó en `claude-config/` y `scripts/install-claude-config.sh` lo copia
  a su lugar sin sobrescribir nada.
- **Revisar:** borrar `claude-config/` y el script después de instalar.

## D13. Cierre como sección posterior al pin (no escena dentro de la timeline)

- **Motivo:** el cierre tiene formulario (radios, formato, botón) y es la parte más importante para
  convertir; en el flujo normal es más robusto (foco, teclado, `scrollIntoView`, mismo componente
  en móvil y con movimiento reducido) y no alarga el pin. «Siguiente» de la última escena hace
  scroll hasta `#cierre`. Su fondo continúa el del escenario (mismo `--scene-to` de la última
  familia) para que no haya corte.
- **Composición:** cuatro franjas con el degradé de cada familia; la elegida se ensancha (solo en
  ≥1100 px, por interacción, no por scroll) y el pedido toma su tema.

## D14. Metadatos que dependen del entorno se resuelven al compilar

- **Motivo:** canonical, `og:url` y JSON-LD necesitan `VITE_SITE_URL`; el plugin `seoHtml` de
  `vite.config.ts` los inyecta solo si está definida (no se inventa dominio) y reemplaza
  `%BRAND_NAME%` en `index.html`. Sin librerías nuevas.

## D15. Botón fijo de pedir en móvil

- **Motivo:** la mayoría del tráfico es móvil. Barra inferior con mensaje genérico, ≥44 px,
  safe-area (`viewport-fit=cover`), que se esconde al llegar al cierre (que tiene su propio botón
  pegajoso) para no tapar contenido.
