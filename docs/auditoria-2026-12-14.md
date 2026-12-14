# Auditoría de Cuadre (app + tablero)

Fecha: 14 de diciembre de 2026. Agente: cuadre-auditor-codigo. No se modificó ningún archivo de la app ni del tablero.
Alcance: `/tmp/work/app` (src/core, pruebas, src/content, pages, components, hooks, ruta/progreso, PWA, README) y `/home/user/dash/index.html`.

## Resultados de ejecución
| Comando | Resultado |
|---|---|
| `npm test` (/tmp/work/app) | 2 archivos, 29 pruebas, todas pasan (163 ms). |
| `npm run build` | `tsc -b` y `vite build` correctos; PWA generateSW, 11 entradas precacheadas (375 KiB); JS 364 kB (114 kB gzip). |
| `npm run lint` (extra) | 4 advertencias (react/only-export-components en AlertaCard y ParametrosTabla; set-state-in-effect en Layout.tsx:25). Sin errores. |

## Verificación manual de cálculos del tablero
Se extrajo `calcD()` y la lógica de rebaja del HTML y se ejecutó en Node, contra cálculo a mano (aporte = sueldo × 9,45 %; base = sueldo×12 − aporte×12; impuesto = base fija + (base − límite inferior) × tasa).

| Caso | Aporte/mes | Base imponible | Tramo | Impuesto causado | Nivel | A mano |
|---|---|---|---|---|---|---|
| 510 | 48,195 | 6.120 − 578,34 = 5.541,66 | 0 % | 0 | 1 | OK |
| 1.500 | 141,75 | 18.000 − 1.701 = 16.299 | 10 % (15.549–20.188) | 167 + 750×0,10 = 242,00 | 5 | OK |
| 3.000 | 283,50 | 36.000 − 3.402 = 32.598 | 15 % (26.700–35.136) | 1.412 + 5.898×0,15 = 2.296,70 | 6 | OK |

Otros cálculos confirmados: décimo tercero = sueldo (anual/12); patronal 11,15 % (510 → 56,865); umbral de sueldo para empezar a pagar = 12.208 / (12 × 0,9055) = 1.123,50 (con 1.123,50 base 12.207,95 y nivel 1; con 1.123,60 base 12.209,04 y nivel 4: la frontera funciona). Consistencia interna de la tabla 2026: cada «impuesto base» coincide con el acumulado del tramo anterior (167, 631, 1.412, 2.678, 4.965, 8.823, 15.025, 24.572; redondeos de ±1 USD). Diez días de calendario por noveno dígito: 10,12,…,26 y 0→28 (coincide con la pruebas del core). Tope por canastas con 821,80: 7→5.752,60; 20→16.436 (rebaja máx. 2.958,48); catastrófica 100→82.180. Los ejemplos actuariales y de lecciones (VP 97,09; TEA 26,82 %; VAN −58,9; z=−1→15,9 %; VAN 44,48; TIR ≈12,5 %; 24,5 %; 12,68 %) se recalcularon y son correctos.

Casos borde (resultado real del código):
| Caso | Resultado | Valoración |
|---|---|---|
| Sueldo 0, vacío, «abc», −100 | Se limita a 0: aporte 0, base 0, nivel 1, sin NaN | OK |
| Cargas 5 | `CANASTAS[5]` = 20, tope 16.436 | OK |
| Cargas con valor corrupto en localStorage (p. ej. «x») | `+S.cargas` → NaN → 0 | OK |
| Gastos mayores que el tope (sueldo 3.000, gastos 50.000, 5 cargas) | Se usa el tope: rebaja 2.958,48; impuesto 0 | OK (el impuesto 2.296,70 queda en 0 porque la rebaja lo supera) |
| Gastos negativos (−500, sueldo 3.000, 0 cargas) | Rebaja −90 y «impuesto después de la rebaja» 2.386,70, MAYOR que el causado 2.296,70 | Fallo (ver H-04) |
| Canasta negativa o 0 | Tope negativo o 0, sin protección | Fallo menor |
| Ventas negativas en empresa | `Math.max(0,…)` correcto | OK |

## Hallazgos priorizados

| # | Sev. | Dónde | Qué | Cómo corregir |
|---|---|---|---|---|
| H-01 | Alta | Tablero, `pintarDeducRes` (0.18 en 4 sitios), nivel 2 «Rebaja: … 18 %», «cada dólar … te devuelve 18 centavos» | El 18 % de rebaja NO está en la lista de cifras confirmadas y se presenta como hecho, sin fuente ni marca «sin verificar». Es la base de todo el cálculo de rebaja y de la tabla «Rebaja máx.». Si el porcentaje legal fuera otro, todo el bloque de optimización de impuestos engaña. | Constante editable `REBAJA_PCT`, con marca «sin verificar» y fuente (Primicias/SRI) visible en el nivel 2, en la tabla y en el aviso; no confirmar hasta tener 2 fuentes. Indicar que el cálculo es una simulación. |
| H-02 | Alta | Tablero, `calcD` y todo el mapa/niveles | El ingreso gravado se simplifica a sueldo × 12 menos IESS; no se menciona que décimos, utilidades y otros ingresos se excluyen, ni que no se descuentan otras deducciones. La frase del nivel 1 sugiere que «décimos» tienen un trato específico, pero el cálculo no lo explica. Con décimos o utilidades el nivel real puede ser distinto. Falta marca. | Agregar nota visible bajo el resultado: «Cálculo simplificado: solo sueldo mensual × 12 menos aporte IESS; no incluye utilidades, otros ingresos ni tratamiento de décimos (sin verificar)». Marcar «sin verificar» el tratamiento de décimos y confirmarlo en SRI antes de afirmarlo. |
| H-03 | Alta | App: `nivel4-formalizacion.ts` (topes 20.000 y 300.000, `verificado:false`, fuente «según informe del proyecto»); tablero nivel 4 par (sin verificar) vs. bloque empresa (`verificado en prensa`) | Incoherencia con la lista confirmada: los topes RIMPE SÍ se confirmaron. La app los muestra como «Sin verificar» con una fuente que no es una fuente, mientras el tablero los marca «verificado» en un sitio y «sin verificar» en otro. | Unificar: marcar verificado con fuente «Lexis Noticias, 6 jul. 2026 (+ segunda fuente)» y `vigenteDesde`; si solo hay una fuente, usar «sin verificar» en todos los sitios y quitar «verificado» del bloque empresa. |
| H-04 | Media | Tablero, `pintarDeducRes` (gastos y canasta sin límite inferior) | Gastos negativos producen rebaja negativa y el impuesto «después de la rebaja» sube por encima del causado. El atributo `min=0` del HTML no impide escribirlo ni pegarlo; localStorage tampoco se sanea. | `const gastos=Math.max(0,+S.gastos||0)`, `can=Math.max(0,+S.canasta||0)`; sanear también al leer localStorage. |
| H-05 | Media | Tablero, nivel 1 «Hasta USD 12.208 al año (≈ USD 1.017,33 al mes)» vs. mensaje dinámico (umbral 1.123,50) | Dos umbrales distintos para «bajo la base»: el estático compara el ingreso bruto con 12.208 y el dinámico compara la base tras el IESS. Con sueldo 1.100 el texto dice «Hasta 1.017,33» pero el cálculo dice nivel 1. Además la sección «¿Debes declarar?» usa ingreso bruto («Sí por ingresos») mientras el resultado dice «No pagas impuesto». | Explicar en el nivel 1 la diferencia entre ingreso y base; cambiar el rango estático o añadir «(base imponible, tras el aporte IESS: unos USD 1.123,50)». Aclarar en «¿Debes declarar?» que esa regla es aproximada y sin verificar. |
| H-06 | Media | Tablero, niveles 4–7 `par` y tabla de renta; nivel 1 `par` | Marcas incoherentes con la lista confirmada: la fracción básica (2 fuentes) no lleva «verificado» en el nivel 1; los tramos (1 fuente jurídica) no llevan ninguna marca en los niveles 4–7 aunque alimentan el cálculo; solo la nota al pie los califica. | Nivel 1: añadir VOK. Niveles 4–7 y cabecera de la tabla: «sin verificar (1 fuente)» hasta tener segunda confirmación. |
| H-07 | Media | Tablero nivel 2 `par`: «Valor de la canasta … sin confirmar» vs. cuadro de deducciones «aparece en dos notas» | USD 821,80 está confirmado (2 fuentes) y aquí aparece «sin confirmar». También los «7 canastas» y «9 a 20» se dicen «confirmados por Primicias» sin marca coherente, y «100 canastas» (catastróficas) no tiene marca. | Marcar 821,80 como verificado (2 fuentes); 7 y 9–20 con su fuente; 100 canastas y el detalle por carga, «sin verificar». |
| H-08 | Media | Tablero, cuadros «Cuándo declarar» y «Cómo optimizar legalmente» | Afirmaciones normativas sin marca ni fuente: calendario de marzo por noveno dígito (solo el aviso sobre 2027 está marcado), «Registra tus cargas antes de febrero», «proyección de gastos en febrero», umbral «USD 12.081 para 2025», «se declara si ganas más de 12.208». | Marcar cada una «sin verificar» y citar fuente; mover fechas a constantes editables. |
| H-09 | Media | Tablero (`<a onclick>` en el mapa, `ir()`); pestañas `role="tab"` | Los enlaces «Ver nivel N» del mapa son `<a>` sin `href` ni `tabindex`: no se alcanzan con teclado. Las pestañas tienen `role=tab` pero sin `aria-controls`, `tabpanel`, ni flechas de teclado. `aria-live` en el resultado anuncia en cada tecla. | Usar `<button>` o `href="#nivel-N"`; completar patrón ARIA de pestañas o quitar los roles; `aria-live="polite"` con `aria-atomic` y anuncio al cambiar (debounce). |
| H-10 | Media | App: ausencia de la ruta Relación de dependencia y de las cifras confirmadas | La app solo contiene la ruta de empresa (7 niveles). SBU 482/500, IESS 9,45 %/11,15 %, canasta, fracción básica y tabla de renta existen solo en el tablero HTML, sin pruebas. `src/core/tributario.ts` no tiene IESS ni renta. Los cálculos del tablero (JS en HTML) no tienen ninguna prueba. | Mover la lógica a `src/core/renta.ts` (función pura, constantes con fuente y marca) con pruebas para 510, 1.500 y 3.000 y los bordes anteriores; o declarar en README que el tablero es un prototipo separado. |
| H-11 | Media | App: `NivelDetalle.tsx` «La pregunta de tu tutor»; tablero/`AVISO_EDUCATIVO` «Profundiza cada tema con una IA»; `README` | «Tutor» sugiere una función interactiva que no existe (solo hay una pregunta fija). La app no incluye IA; el texto remite a una IA externa, lo cual es correcto pero conviene decirlo así. | Renombrar a «Pregunta para pensar» o añadir «Cuéntasela a tu IA o a un compañero». En el aviso: «usa la IA que prefieras (fuera de Cuadre)». |
| H-12 | Media | App: `useLocalStorage.ts`, `useRuta.ts` | Datos corruptos en localStorage: si lo guardado es un string o un objeto sin las claves anidadas (p. ej. `{"iniciados":null}`), `{...inicial,...parsed}` lo acepta y `progreso.iniciados[id]` lanza TypeError (pantalla en blanco). Un string guardado se esparce carácter por carácter. | Validar la forma (guardia de tipo o función `sanear`) y caer al valor inicial; `ErrorBoundary` en `App.tsx`. |
| H-13 | Baja | `core/tributario.ts` `diaVencimiento(NaN)` | Devuelve NaN (el clamp no controla NaN). | `Number.isFinite(noveno) ? … : 10`. |
| H-14 | Baja | Pruebas | No hay pruebas de `rotacionInventario`, `precioParaMarkup`, flujo con crecimiento, `diagnostico` en peligro, ni valores extremos (negativos, NaN). `core/` sin pruebas de bordes de `puntoEquilibrio` con costos fijos 0 o ventas 0. | Añadir esos casos; `vitest --coverage`. |
| H-15 | Baja | Tablero `<link>` a Google Fonts; BRAND.md dice «sin CDN, funciona offline» | El tablero depende de un CDN externo (privacidad, offline) y contradice la marca. | Usar la fuente local o `system-ui`. |
| H-16 | Baja | Tablero `calcE()`: `nivel:4` fijo; mapeo a niveles | La ruta empresa siempre marca «Estás aquí» en el nivel 4 sin importar los datos. En dependencia, los niveles 0 y 3 nunca se marcan (0 es conceptual y 3 no tiene límite propio). | Aclarar en el texto: «tu régimen te ubica en el nivel 4; los demás son progresivos» y no mostrar «Estás aquí» en empresa, o decidir una regla. |
| H-17 | Baja | App: contenido con formatos mezclados (`$1,000`, `$5.00` vs `USD 1.500,00`), `README`: «`/ruta`» (en realidad `#/ruta`), `index.html` con rutas absolutas `/icono.svg`, `NivelDetalle` «Las lecciones de este nivel llegan pronto» | Inconsistencia de formato numérico (es-EC) y rutas que fallarían en un subdirectorio; promesa menor de «llegan pronto». | Unificar a `1.000,00`; usar `%BASE_URL%`; cambiar el texto a «Aún no hay lecciones; prueba las calculadoras». |
| H-18 | Baja | Tablero: cabecera «base normativa: SRI»; tabla y encabezados | El IESS no es del SRI; saltos de encabezado (h2→h4); `tr.hoy` se distingue por color y negrita, sin texto. | «base normativa: SRI e IESS»; añadir «◀ tu tramo» como texto. |
| H-19 | Baja | PWA `vite.config.ts` | Funciona (build y SW). Falta `id` y `screenshots` en el manifest; `start_url: '.'` correcto con HashRouter. Sin pruebas de instalación offline. | Añadir `id`, `scope`, y probar offline en Lighthouse. |

## Cifras normativas vs. lista confirmada (diciembre 2026)
| Cifra | Confirmada | En el tablero | En la app | Coherencia |
|---|---|---|---|---|
| Fracción básica 2026 USD 12.208 (2 fuentes) | Sí | Sin marca en el nivel 1; la nota de la tabla la califica bien | No existe | Falta VOK (H-06) |
| Tramos de la tabla (1 fuente) | Sí, una fuente | Sin marca en niveles 4–7 | No existe | Falta «sin verificar (1 fuente)» (H-06) |
| SBU 482 (2026) / 500 (2027) | Sí | VOK | No existe | Correcto; falta en la app |
| IESS 9,45 % / patronal 11,15 % | Sí | VOK | No existe | Correcto; falta en la app |
| Canasta ene-2026 USD 821,80 | Sí | «sin confirmar» en nivel 2; sin marca en deducciones | No existe | Incoherente (H-07) |
| Topes RIMPE 20.000 / 300.000 | Sí | VOK en empresa, «sin verificar» en nivel 4 | `verificado:false` | Incoherente (H-03) |
| 18 % de rebaja | No está en la lista | Sin marca | No existe | Falta marca (H-01) |
| 7 / 9–20 canastas; 5 cargas | No está en la lista | «Primicias» sin marca | No existe | Marcar (H-07) |
| Fondos de reserva 8,33 % | No está en la lista | «sin verificar» | No existe | Correcto |
| IVA 15 % | No está en la lista | «sin verificar» | `verificado:false` | Correcto |
| Calendario por noveno dígito | No está en la lista | Parcialmente marcado | Con aviso de verificar | Ver H-08 |

## Promesas falsas o cifras sin fuente
- «Tutor» (H-11) y «lecciones llegan pronto» (H-17): sugieren funciones que no existen.
- Las calculadoras de amortización y de proyección/estados financieros aparecen correctamente como «Próximamente» en la app y «(próximamente)» en el tablero; no hay promesa falsa.
- La app no ofrece IA, cuentas, sincronización, pagos ni reportes; el README los lista como «Futuro», y es honesto. El texto «Profundiza con una IA» es una invitación externa, no una función.
- Cifras sin fuente: 18 %, 12.081 (2025), 100 canastas, fechas de febrero (H-01, H-07, H-08).
- Caso Waykana (220 acciones a USD 909, 2021): en la app está declarado «por verificar»; bien.

## Aspectos correctos
- `core` nunca divide por cero (`div` devuelve null) y las pruebas pasan; fórmulas coinciden con el README.
- Aviso educativo con el tono pedido por el dueño (aprender y profundizar con IA, contrastar con contador).
- Marca de color y tipografía con tokens, foco visible, objetivos táctiles de 48 px y estados con icono y texto en la app.

## Estado tras la pasada final
Fecha: 14 de diciembre de 2026, tras el rediseño visual v4. Agentes: cuadre-disenador, cuadre-revisor-texto, cuadre-auditor-codigo. Alcance de H-01 a H-19: los hallazgos del tablero HTML original se consideran resueltos solo si la app los cubre; el tablero ya no es el producto.

Números finales: `npm test` 78 pruebas en 7 archivos, todas pasan; `npm run contraste` 149 pares, 0 fallos (par más justo 3,00:1 en bordes, 4,51:1 en texto); `npm run lint` (`oxlint src`) sin advertencias; `npm run build` y `npm run build:artifact` correctos; `limite-texto`: máximo 23 palabras, 0 de 16 pantallas sobre 25.

| # | Estado | Evidencia |
|---|---|---|
| H-01 | Resuelto | `core/dependencia.ts` `rebajaPct` con fuente (Primicias y Crónica) y marca `verificado`; `Sueldo.tsx` muestra el `Sello`. |
| H-02 | Resuelto | `Sueldo.tsx` muestra «Cálculo simplificado»; la tarjeta Décimos dice que no suman a la base. |
| H-03 | Resuelto | `TOPES_RIMPE` en core con fuente Lexis Noticias, 6 jul. 2026 y `verificado: true`; nivel4 usa `verificado: true`. |
| H-04 | Resuelto | `calcularDependencia` limita cargas a 0-5; pruebas en `dependencia.test.ts`. |
| H-05 | Resuelto | Límites por nivel calculados con `rangoNivel`/`sueldoParaBase` (1.123,50 como umbral); la lista de `/sueldo` los muestra. |
| H-06 | Resuelto | `fraccionBasica` con fuente y `verificado: true` en `PARAMETROS_2026`. |
| H-07 | Resuelto | `canasta` 821,80 con fuente y marca; el tope usa `CANASTAS`. |
| H-08 | Pendiente | Fechas por noveno dígito siguen en `diaVencimiento` con aviso de verificar; falta una constante editable por año con marca. |
| H-09 | Resuelto | `Tabs.tsx` con flechas, Inicio/Fin, `aria-controls`, `tabIndex`; nodos de ruta son `<a>` con href. |
| H-10 | Resuelto | `src/core/dependencia.ts` con pruebas; `/sueldo`, `visual/modelos.ts` y `visual/calculo.ts` llaman a `calcularDependencia`, sin lógica duplicada. |
| H-11 | Resuelto | No queda «tutor» como texto visible (solo una clase CSS); el aviso dice «usa tu IA». |
| H-12 | Resuelto | `useLocalStorage` valida con `sanear`; `ErrorBoundary` en `App.tsx`; `storage.test.ts`. |
| H-13 | Resuelto | `diaVencimiento` usa `Number.isFinite`. |
| H-14 | Pendiente | Hay pruebas nuevas (78), pero no se encontró cobertura de `rotacionInventario` ni `precioParaMarkup`. |
| H-15 | Resuelto | La app usa `@fontsource-variable/josefin-sans`, sin CDN. |
| H-16 | Resuelto | El nivel de la ruta sale de `calcularDependencia` (`useSueldo`); empresa por `regimenPorVentas`. |
| H-17 | Pendiente | `index.html` conserva `/icono.svg`, `/icon-192.png` absolutos; sin `%BASE_URL%`. Formato es-EC unificado vía `lib/format.ts`. |
| H-18 | Resuelto | Fila actual con texto y número de nivel; iconos además de color. |
| H-19 | Pendiente | El manifest sigue sin `id` ni `screenshots`; sin prueba Lighthouse offline. |

Hallazgos nuevos
| # | Sev. | Dónde | Qué | Estado |
|---|---|---|---|---|
| N-01 | Baja | `package.json` | `npm run lint` leía `dist-artifact` (cientos de advertencias de código ajeno). | Resuelto: ahora `oxlint src`. |
| N-02 | Baja | `src/index.css` | CSS muerto `.nodo-boton` y `.card-ruta`. | Resuelto: eliminado. |
| N-03 | Media | `AVISO_EDUCATIVO` en el `<footer>` | 58 palabras (53 sin la etiqueta) en el pie; plegado, el contador de texto no lo cuenta. Si se contara abierto, cada pantalla sumaría 58 más. | Pendiente de decisión (ver nota). |
| N-04 | Baja | `/tributario` | Pantalla con mucho texto (checklist de 10 ítems), fuera de la regla de 25 palabras, que aplica solo a niveles. | Pendiente: moverla a pictogramas con detalle plegado. |
| N-05 | Baja | `/aprende` | Lista de lecciones sin pictograma por lección (solo número). | Pendiente. |
| N-06 | Info | `scripts/limite-texto.mjs` | Solo mide `<main>`; el aviso del pie queda fuera. | Documentado. |

Nota sobre el aviso del pie: con el criterio estricto de Pablo debería contarse, porque es texto que el usuario puede abrir en cada pantalla. Cerrado se ve «Aprende más y usa tu IA» (5 palabras, fuera de `<main>`). Abierto suma 58 palabras: un nivel de 23 pasaría a 81 y uno de 14, a 72. Opciones: acortarlo a unas 20 palabras o contarlo y exigir el total.

## Estado tras feedback de Pablo
Fecha: 14 de diciembre de 2026. Agentes: cuadre-disenador, cuadre-revisor-texto, cuadre-auditor-codigo (pasada final tras Agenda, Crédito, Perfil, color por entorno y dos ingresos).

Números finales: `npm test` 145 pruebas en 17 archivos, todas pasan; `npm run contraste` 217 pares, 0 fallos; `npm run lint` 0 avisos; `npm run build` y `npm run build:artifact` correctos; `limite-texto`: 16 niveles con máximo 24 palabras (≤ 25) y 7 pantallas nuevas con máximo 40 (límite 40, Profundizar y acordeones cerrados). Capturas móviles 390×844 en `/tmp/work/shots/v6/`.

| Pedido de Pablo | Estado | Evidencia |
|---|---|---|
| Agenda y avisos de fechas (multas, patente, documentos) | Resuelto | `/agenda`, campana con insignia en la cabecera (`useConteoAgenda`), enlace «Ver mis fechas» en la Ruta, `.ics`. Los avisos del navegador solo salen con la app abierta; se dice en pantalla. |
| «Ya lo hice» sube la tranquilidad | Resuelto | Agenda llama `useTranquilidad().cumplir` desde tarjetas y desde «Mis fechas». |
| Estado vacío de Agenda | Resuelto | Campo `configurado` en el perfil (true al guardar en `/perfil`); sustituye la heurística de valores por defecto. |
| RIMPE de 3 años, «cuándo se rompe» | Resuelto en la interfaz | Panel con barra de 36 meses y avisos a 6, 3 y 1 mes. Ver pendientes sobre la fuente. |
| Simuladores Produbanco, Pichincha, JEP | Parcial | `/credito` en el menú de Calculadoras y en el nivel Financiarme de empresa; cuota fija arriba, comparación A/B, tabla de pagos en Profundizar. Faltan tasas de Pichincha y producto de JEP (ver pendientes). |
| Menos texto, más visual | Resuelto | Crédito pasó de 47–91 a 33–40 palabras; Agenda con RIMPE, de 81 a 34; ajustes, ayudas y tabla quedan en «Ajustar» y «Profundizar». La advertencia «Tope BCE, no la tasa del banco» (7 palabras) queda junto a la tasa. |
| Entorno de emprendimiento de otro color | Resuelto | Café y ámbar en cabecera, tarjetas y botones; verificado en capturas 08–10 y 13–14. |
| Letra muy grande | Resuelto | Tamaño editable en `/perfil` (13/14/16 px); la cabecera cabe también con letra grande. |
| Dos ingresos (fijo y variable) | Resuelto | Interruptor en `/sueldo`, captura 04b. |
| «Sin verificar» discreto | Resuelto | Sello pequeño en gris; el verde solo cuando está verificado. |

Correcciones de esta pasada (diseño): la campana empujaba el botón de perfil fuera de pantalla a 390 px (se ocultan los iconos del selector y se compacta la cabecera); la cuota fija quedaba tapada por la cabecera (ajuste del `top`); en «Mi negocio» el naranja de la cuota y de la barra de intereses daba 2,78:1 sobre el café y se cambió a ámbar; el texto «meses» del RIMPE chocaba con los avisos; una tarjeta hecha usaba opacidad (bajaba el contraste) y ahora usa fondo verde suave. Nivel 5 de empresa ya no dice «amortización próximamente»: enlaza a `/credito`.

Pendientes (no resueltos):
- Tasas de Banco Pichincha por cargar: el usuario debe escribir la tasa.
- Cooperativa JEP: sin producto confirmado; las dos tasas están «por confirmar».
- RIMPE de 3 años: una sola fuente; confirmar en el SRI.
- Calendario de IVA y fecha de patente: por confirmar (la patente la fija el municipio; la escribe el usuario). Sigue abierta H-08.
- Umbrales de Cuadri y del semáforo de cuota (20 % y 35 %) son reglas didácticas, no normas ni políticas de un banco.
- «Comparando» llega justo a 40 palabras; no hay margen para sumar texto.
- Sin servidor no hay avisos con la app cerrada (solo el `.ics`).
- Siguen abiertas H-14, H-17, H-19 y N-03 a N-05.
