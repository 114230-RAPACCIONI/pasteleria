# Yins — landing de pastelería

Landing comercial con un escenario fijo que se transforma con el scroll (tortas, tartas,
galletitas y alfajores, budines y muffins) y pedido directo por WhatsApp. React + Vite + TypeScript + GSAP.

> Estado: **entorno de desarrollo preparado**. La landing todavía no está construida;
> `src/App.tsx` es un esqueleto que valida la configuración.

## Empezar

```bash
bash scripts/install-claude-config.sh   # una vez: activa agentes, skills, comandos y CI
nvm use && npm install
cp .env.example .env.local
npm run dev
```

Antes de cerrar cualquier cambio: `npm run check`.

## Documentación

- [`docs/ENVIRONMENT.md`](docs/ENVIRONMENT.md): estructura y uso del entorno.
- [`docs/design-brief.md`](docs/design-brief.md): concepto, escenas y referencias.
- [`docs/DECISIONS.md`](docs/DECISIONS.md): decisiones técnicas y su porqué.
- [`docs/PENDING.md`](docs/PENDING.md): lo que falta definir o configurar.
- [`CLAUDE.md`](CLAUDE.md): reglas y contexto para trabajar con Claude Code.
