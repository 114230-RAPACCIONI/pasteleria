#!/usr/bin/env bash
# Instala la configuración de Claude Code y el CI desde claude-config/ a sus ubicaciones finales:
#   claude-config/dot-claude/  ->  .claude/
#   claude-config/ci.yml       ->  .github/workflows/ci.yml
# Existe porque las herramientas remotas con las que se preparó el repo no pueden escribir en
# .claude/ ni en .github/workflows/. No sobrescribe archivos que ya existan.
set -euo pipefail
cd "$(dirname "$0")/.."

[ -d claude-config/dot-claude ] || { echo "No encuentro claude-config/dot-claude. ¿Ya lo instalaste?"; exit 1; }

mkdir -p .claude .github/workflows
cp -Rn claude-config/dot-claude/. .claude/
cp -n claude-config/ci.yml .github/workflows/ci.yml

echo "Listo. Instalado en .claude/ y .github/workflows/ci.yml (sin sobrescribir nada existente)."
echo "Ahora podés borrar la carpeta claude-config/ y este script."
