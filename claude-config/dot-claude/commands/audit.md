---
description: Auditoría de calidad en paralelo (dirección de arte + accesibilidad/rendimiento/SEO/conversión + código) con un resumen priorizado
argument-hint: [alcance opcional, ej: "escena tortas" o "toda la landing"]
---

Auditá la landing${ARGUMENTS:+ — alcance: $ARGUMENTS}.

Lanzá estos tres agentes en paralelo, cada uno con el alcance indicado, y esperá sus informes:

- `art-director`: veredicto visual y test anti-plantilla.
- `quality-auditor`: accesibilidad, móvil, rendimiento, SEO y conversión.
- `code-reviewer`: calidad del código y convenciones sobre los cambios actuales (`git diff`).

Después consolidá en un único resumen, sin repetir lo que digan dos agentes:

1. **Bloqueante** (hay que arreglar antes de seguir).
2. **Importante**.
3. **Mejoras**.
4. **Qué no se pudo verificar** y con qué herramienta se verificaría (por ejemplo Lighthouse en
   el navegador).

No modifiques archivos en este comando: solo informá y proponé el orden de trabajo.
