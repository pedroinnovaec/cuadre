# Patrones de interacción (v5)

**Nota honesta sobre la fuente.** Solo se consultó información pública y reseñas sobre Kamina (app ecuatoriana de educación financiera). No se vieron capturas de pantalla de la app ni se usó su código. No se copia su marca, sus textos ni su diseño: se toman ideas de interacción y se implementan con el lenguaje visual propio de Cuadre.

## Lo que se tomó (y dónde está)
| Patrón | Implementación en Cuadre |
|---|---|
| Tarjeta resumen con una cifra y un siguiente paso | `TarjetaFinDeMes` en Ruta («Tu fin de mes»); lógica pura en `src/lib/finDeMes.ts` |
| Asistente con consejos breves | **Cuadri**, por reglas (no es IA), frases de 12 palabras o menos: `src/lib/cuadri.ts`, `components/Cuadri.tsx`. Se usa en Sueldo, dos ingresos, régimen, Precio y Flujo. `consejoCuota` queda listo para Crédito |
| Adivina antes de ver | `Adivina` en el paso Calcula (`visual/TiraNivel.tsx`, opciones en `visual/adivina.ts`): tres opciones, refuerzo positivo, botón «Ver» para saltar |
| Proyección «si sigues así» | `LineaProyeccion` (12 meses) en Flujo y en dos ingresos; `src/lib/proyeccion.ts` |
| Recompensa por conducta | Medidor **Tranquilidad**: sube al marcar fechas cumplidas, no baja ni castiga. `useTranquilidad` (clave `cuadre.tranquilidad`); Agenda puede usar `cumplir(id, fecha)` |
| Tarjetas tocables y gestos | Mapa de relaciones en Sueldo: tarjetas que se expanden con animación suave y se hunden al tocar; deslizar izquierda/derecha cambia de nivel (con botones equivalentes) |
| Retroalimentación inmediata | `ToastProvider`/`useToast`: avisos con `role="status"`, cierre de 44 px |

Accesibilidad: todo respeta `prefers-reduced-motion`, objetivos táctiles de 44 px o más, y ninguna señal va solo en color.

## Lo que NO se tomó
- Marca, nombres, textos, ilustraciones, paleta y estructura de pantallas.
- Gamificación competitiva (puntos, rachas, rankings) y presión por perder progreso.
- Asistente con IA generativa: Cuadri es de reglas, auditables y sin enviar datos a ningún servidor.
- Cualquier cifra o contenido educativo de esa app: el contenido de Cuadre sale de `src/core` y `src/content`.

Los umbrales de Cuadri (p. ej. cuota mayor al 35 % del ingreso) son reglas prácticas de enseñanza, no normas del SRI.
