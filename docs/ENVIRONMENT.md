# Guía del entorno de desarrollo

Cómo está organizado el repositorio y cómo usar lo que contiene.

## Puesta en marcha

```bash
cd pasteleria-landing
bash scripts/install-claude-config.sh   # una vez (ver nota abajo)
nvm use            # Node 22 (.nvmrc)
npm install
cp .env.example .env.local
npm run dev        # http://localhost:5173
```

> **Nota:** hasta correr `scripts/install-claude-config.sh`, la carpeta `.claude/` y
> `.github/workflows/ci.yml` no existen: su contenido está en `claude-config/` (las
> herramientas remotas con las que se preparó el repo no pueden escribir en esas rutas).
> En el mapa de abajo se muestran en su ubicación final.

## Mapa del repositorio

```
.
├── CLAUDE.md                  Instrucciones del proyecto para Claude (se carga solo)
├── .claude/
│   ├── settings.json          Permisos, bloqueo de lectura de .env y hook de formato
│   ├── agents/                art-director, motion-engineer, quality-auditor, code-reviewer
│   ├── skills/                scroll-scene, asset-pipeline, content-config, landing-seo-conversion
│   └── commands/              /check, /new-scene, /audit
├── .github/workflows/ci.yml   CI: npm ci + npm run check
├── docs/                      brief de diseño, decisiones, pendientes, esta guía
├── public/                    favicon, robots.txt
├── scripts/hooks/format.mjs   Hook que formatea con Prettier lo que Claude edita
├── src/
│   ├── config/site.ts         Datos del negocio desde variables de entorno
│   ├── data/products.ts       Catálogo tipado (familias, productos, variantes, temas)
│   ├── lib/whatsapp.ts        Enlace de pedido (+ test)
│   ├── hooks/useReducedMotion.ts
│   ├── styles/                tokens.css (variables por escena) y global.css
│   ├── App.tsx / main.tsx     Esqueleto de validación (se reemplaza por el escenario)
│   └── components/            (se crea al construir la landing)
└── index.html                 Metadatos SEO provisorios
```

## Archivos de configuración

| Archivo                             | Función                                                            |
| ----------------------------------- | ------------------------------------------------------------------ |
| `package.json`                      | Scripts (`dev`, `build`, `check`, …) y dependencias                |
| `package-lock.json`                 | Versiones exactas verificadas                                      |
| `vite.config.ts`                    | Vite + React, alias `@/`, chunk aparte para GSAP, config de Vitest |
| `tsconfig*.json`                    | TypeScript estricto (`noUncheckedIndexedAccess`, etc.)             |
| `eslint.config.js`                  | ESLint 10 flat config: TS, React Hooks, accesibilidad (jsx-a11y)   |
| `.prettierrc.json`, `.editorconfig` | Formato consistente                                                |
| `.nvmrc`                            | Versión de Node                                                    |
| `.env.example`                      | Variables públicas esperadas (`VITE_*`)                            |
| `.gitignore`                        | Excluye `node_modules`, `dist`, `.env*`, originales pesados        |

## Cómo trabajar con Claude en este repo

- Abrí Claude Code en la carpeta: `CLAUDE.md` y `.claude/` se cargan solos.
- `/check` antes de cerrar una tarea; `/audit` antes de dar por buena una escena;
  `/new-scene <nombre>` para sumar una familia.
- Para movimiento delegá en `motion-engineer`; para dudas visuales en `art-director`.
- El hook de formato corre solo: no hace falta pedir «formateá».

## Flujo recomendado para construir la landing

1. Completar lo urgente de `docs/PENDING.md` (marca, catálogo, fotos). Mientras tanto se puede
   avanzar con placeholders.
2. Construir el escenario fijo (`Stage`) con la skill `scroll-scene`, empezando por UNA escena.
3. Sumar escenas, versión móvil y movimiento reducido.
4. Cierre de pedido, SEO y medición (`landing-seo-conversion`).
5. `/audit` y lista previa al lanzamiento.
