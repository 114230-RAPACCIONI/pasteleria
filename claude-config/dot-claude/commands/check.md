---
description: Corre la validación completa del proyecto (lint, formato, tipos, tests y build) y resume los resultados
allowed-tools: Bash(npm run check), Bash(npm run lint:fix), Bash(npm run format), Bash(git status), Bash(git diff *)
---

Ejecutá `npm run check` y reportá el resultado.

1. Si pasa, respondé en una línea con lo que se verificó (lint, formato, tipos, tests, build).
2. Si falla por formato o lint autoarreglable, corré `npm run format` y/o `npm run lint:fix` y
   volvé a correr `npm run check` una vez.
3. Si sigue fallando, agrupá los errores por archivo, explicá la causa de cada uno y arreglalos si
   el cambio es claro y chico. Si el arreglo implica una decisión de diseño o de alcance, no lo
   hagas: describilo y preguntá.
4. No silencies reglas de ESLint ni uses `@ts-ignore` para hacer pasar la validación.

$ARGUMENTS
