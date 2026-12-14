# Agentes de Cuadre (registro a mano)

Definiciones en `.claude/agents/`. Para invocarlos desde Claude Code: pídelo por nombre ("usa el agente cuadre-disenador para ...") o con `/agents`.

| Agente | Modelo | Para qué sirve | Archivo |
|---|---|---|---|
| cuadre-disenador | Sonnet | Colores, contraste, color por nivel, consistencia visual | `.claude/agents/cuadre-disenador.md` |
| cuadre-revisor-texto | Haiku | Cantidad de texto por pantalla, claridad del español | `.claude/agents/cuadre-revisor-texto.md` |
| cuadre-auditor-codigo | Sonnet | Auditoría de cálculos, cifras normativas, accesibilidad, código y pruebas | `.claude/agents/cuadre-auditor-codigo.md` |

## Agentes que ya se usaron para construir (una sola vez)
| Rol | Modelo | Tarea | Resultado |
|---|---|---|---|
| Contenido | Haiku | 8 lecciones y checklist tributario | `src/content/lecciones.ts`, `checklist.ts` |
| Interfaz MVP | Sonnet | PWA React con calculadoras | `src/pages`, `src/components` |
| Plantillas de niveles | Haiku | 7 niveles y PLANTILLA.md | `src/content/ecuador/` |
| Marca y Ruta | Sonnet | Identidad, Ruta, íconos, capturas | `BRAND.md`, `src/brand`, `src/ruta` |

## Recomendación de uso por costo
Haiku: textos, revisión de longitud, carga de parámetros. Sonnet: código, diseño, auditoría. Opus: decisiones de arquitectura y revisión crítica final.
Regla de oro: toda cifra normativa lleva fuente y fecha, y queda «por confirmar» hasta que una persona la confirme en el SRI o el IESS.

## Rediseño v2 (14 dic 2026)
| Rol | Modelo | Tarea | Resultado |
|---|---|---|---|
| Diseño | Sonnet | Propuesta de color por ruta y nivel | `docs/propuesta-rediseno.json` -> `scripts/gen-niveles.mjs` -> `src/brand/niveles.css` |
| Auditoría | Sonnet | Hallazgos H-01 a H-19 | `docs/auditoria-2026-12-14.md` |
| Implementación | Sonnet | Rutas, Sueldo, ErrorBoundary, pruebas | `src/pages`, `src/components`, `src/lib/storage.ts` |
| Contenido 16 niveles | Haiku | Niveles de empresa 0-7 y dependencia 0-7 | `src/content/ecuador/` |

## Rediseño v3 visual (14 dic 2026)
| Rol | Modelo | Tarea | Resultado |
|---|---|---|---|
| Implementación | Sonnet | Capa principal visual, diagramas por nivel, Profundizar, límite de texto | `src/visual/`, `src/content/ecuador/visual.ts`, `scripts/limite-texto.mjs`, `docs/limite-texto.md` |

## Rediseño v4 (14 dic 2026): lenguaje visual didáctico
| Rol | Modelo | Tarea | Resultado |
|---|---|---|---|
| Diseño (según `cuadre-disenador.md`) | Sonnet | Paleta marino/naranja/azul/ámbar, 16 paletas calculadas, 149 pares de contraste | `scripts/gen-niveles.mjs`, `scripts/contraste.mjs`, `docs/contraste.md`, `BRAND.md` |
| Texto (según `cuadre-revisor-texto.md`) | Haiku | Conteo de palabras por pantalla (máx. 23 de 25) | `scripts/limite-texto.mjs`, frases en `src/content/ecuador/visual.ts` |
| Núcleo (Sonnet) | Sonnet | Dos ingresos, agenda de fechas con .ics y simuladores de crédito (Produbanco, Pichincha, JEP) | `src/core/ingresos.ts`, `agenda.ts`, `bancos.ts`, `src/content/ecuador/bancos.ts` |

## Rediseño v5 (14 dic 2026): sellos discretos, dos ingresos, color por entorno, perfil y patrones
| Rol | Modelo | Tarea | Resultado |
|---|---|---|---|
| Interfaz | Sonnet | «Por confirmar» discreto, segundo ingreso, color de «Mi negocio» (`data-entorno`), `/perfil`, Cuadri, Tranquilidad, adivina, toasts, gestos | `src/components`, `src/hooks/usePerfilUsuario.ts`, `src/brand/entorno.css`, `docs/patrones-interaccion.md` |
