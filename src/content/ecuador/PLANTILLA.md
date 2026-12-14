# Guía de contenido: niveles de Ecuador

Esta guía es para quien cargue o revise contenido de los 7 niveles (`nivel1-idea.ts` a `nivel7-sas.ts`). Los tipos están en `tipos.ts`; los niveles se unen en `index.ts`.

## 1. Agregar o editar una lección

- Las lecciones generales viven en `src/content/lecciones.ts`. Un nivel solo las **importa** por `id` (función `porId`), no las copia.
- Una lección nueva para un nivel va dentro de ese archivo, como `const` tipada `Leccion`, y se agrega al array `lecciones`.
- Campos obligatorios: `id`, `titulo`, `minutos: 3`, `analogia` (1-2 frases), `pasos` (3 a 5), `miniCaso` (situación, pregunta, respuesta con cuentas), `errorComun`. `calculadora` es opcional.
- Marca la lección nueva con el comentario `// BORRADOR` hasta que alguien la revise. `Leccion` no tiene campo de estado.
- Los números del mini caso son ejemplos. Pueden ser de negocios ficticios, pero las cuentas deben estar bien hechas.

## 2. Agregar o editar un parámetro normativo

Cada parámetro es un `ParametroNormativo` en el array `parametros` de su nivel:

- `id` único en todo el proyecto (ej. `rimpe-np-tope-anual`).
- `valor`: `null` hasta que se confirme en la fuente oficial. No copiar cifras de memoria, de blogs ni de otros artículos.
- `fuente`: entidad y documento (SRI, IESS, Superintendencia de Compañías, Superintendencia de Bancos, Banco Central del Ecuador, Bolsas de Valores, Ministerio del Trabajo). No inventar URLs. Si se agrega el enlace, debe abrirse y verificarse.
- `vigenteDesde`: fecha de entrada en vigencia de la norma, formato `AAAA-MM-DD`. Es obligatoria antes de marcar el parámetro como verificado.
- `revisarAntesDe`: fecha límite de revisión. Máximo un año después de la última verificación.
- `verificado`: `false` por defecto.

## 3. Regla de verificado

Marca `verificado: true` **solo** después de confirmar el valor en la fuente oficial:

- SRI para impuestos, RIMPE, IVA, retenciones y calendario tributario.
- IESS para aportes.
- Superintendencia de Compañías para constitución y obligaciones de compañías.
- Superintendencia de Bancos o Banco Central del Ecuador para tasas de crédito.
- Bolsas de Valores de Quito y Guayaquil para comisiones y registro bursátil.

Al marcar `verificado: true`, anota en `fuente` la norma o documento consultado y la fecha de consulta. Si la fuente cambia, vuelve a `false`.

## 4. Retos

Cada nivel tiene un `reto` con:

- `instrucciones`: pasos con los números del propio negocio del usuario.
- `entregable`: lo que se guarda en el plan financiero final.
- `preguntaTutor`: pregunta socrática que pide al usuario explicar cómo llegó a su número. No dar la respuesta.
- `criterios`: condiciones comprobables para aprobar el nivel.

## 5. Fecha de la norma

Cada parámetro debe mostrar la fecha de la norma (`vigenteDesde`) y la fecha de revisión (`revisarAntesDe`). Si no existe fecha, dejar `null` y listarlo en `pendientes`.

## 6. Revisión anual

Revisa todo el contenido al menos una vez al año, y en cada cambio del SRI, IESS o Superintendencia de Compañías. En la revisión:

1. Filtra `PARAMETROS` por `revisarAntesDe` vencido.
2. Confirma cada valor en la fuente oficial.
3. Actualiza `valor`, `vigenteDesde`, `revisarAntesDe` y `verificado`.
4. Revisa `pendientes` de cada nivel y quita lo que ya esté cargado.

## 7. Antes de publicar

- `estado` pasa de `'plantilla'` a `'borrador'` cuando el contenido está completo, y a `'revisado'` cuando una persona lo aprobó.
- Ningún nivel se publica con parámetros `verificado: false` que aparezcan como cifra al usuario.
- Ejecuta `cd /tmp/work/app && npx tsc --noEmit -p tsconfig.app.json 2>&1 | grep content` y no debe haber errores.

## Ejemplo actuarial por nivel
Cada nivel (de ambas rutas, 0 a 7) tiene un ejemplo actuarial en `actuarial.ts`: `nombre` (se muestra entre paréntesis en el título del nivel), `ejemplo` (caso corto con cifras ilustrativas) y `formula`. Las tablas reales (mortalidad, siniestralidad, sanciones, tasas) se cargan como parámetros con fuente y fecha, igual que los demás. Cada nivel de `dependencia/` toma `ACTUARIAL_DEPENDENCIA[n]` y cada nivel de empresa toma `ACTUARIAL_EMPRESA[n]` (0 a 7). Los niveles de dependencia se exportan desde `dependencia/index.ts` como `NIVELES_DEPENDENCIA`.
