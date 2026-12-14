# Límite de texto de la capa principal

Dirección didáctica (Pablo, 14 dic 2026): poco texto, muchos pictogramas y diagramas, una idea por pantalla. Lo detallado (tablas, normativa, calendario, reto, parámetros) vive en **Profundizar**, plegado por defecto (menos del 20 % del uso).

## Reglas
| Capa | Límite |
|---|---|
| Pantalla de nivel, capa principal | objetivo **≤ 25 palabras** visibles; el script falla si pasa de **40** |
| Título | ≤ 5 palabras |
| Frase bajo el diagrama | ≤ 12 palabras |
| Leyendas del diagrama | 1-2 palabras; los números no cuentan |
| Nodo en la ruta | ≤ 3 palabras |
| Profundizar | sin límite estricto; párrafos ≤ 3 frases |

Los textos de la capa principal están en `src/content/ecuador/visual.ts` (los límites de título, frase y nodo se prueban en `src/visual/modelos.test.ts`).

## Cómo se mide
`scripts/limite-texto.mjs` abre cada nivel de las dos rutas en 390×844 con Profundizar cerrado y cuenta las palabras visibles dentro de `<main>`: tokens con letras, sin `<title>`/`<desc>` de SVG, sin texto oculto ni `<details>` cerrados (el aviso «Aprende más y usa tu IA» cuenta sus 5 palabras).

    npm run build
    node scripts/limite-texto.mjs                  # tabla y código de salida
    node scripts/limite-texto.mjs --shots carpeta  # además, capturas por nivel
    node scripts/limite-texto.mjs --detalle        # muestra las palabras contadas

Usa Playwright (`PW_DIR`, por defecto `/tmp/pw`) y `/usr/bin/google-chrome --no-sandbox`; levanta su propio `vite preview` en el puerto 4179 y lo detiene al terminar. También falla si hay errores de consola o si Profundizar aparece abierto.

Estado al 14 dic 2026: máximo 32 palabras; 8 de 16 pantallas sobre el objetivo de 25 (ninguna sobre 40).

## v4 (tira «Del sobre al número»)
Medido con `node scripts/limite-texto.mjs`: máximo 23 palabras, 0 de 16 pantallas sobre el objetivo de 25. El aviso «Aprende más» pasó a un `<footer>` fuera de `<main>` (es nota de la app, no contenido del nivel). Las frases del nivel bajaron a ≤ 8 palabras; «Calcula» solo lleva cifras y signos.

## v6 (Agenda y Crédito)
Pantallas nuevas medidas con Profundizar y acordeones cerrados (límite 40): agenda sin datos 20, dependencia 25, empresa con RIMPE 34; crédito sin datos 33, con datos 36, comparando 40, sin tasa 24. Los 16 niveles: máximo 24 (≤ 25).
