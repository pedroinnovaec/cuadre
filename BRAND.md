# Marca: Cuadre

**Cuadre** viene de "cuadrar las cuentas". Descriptor: *mate financiera para emprendedores* (mate = matemática, en coloquial). Eslogan: **Tus números, claros.**

## Paleta (v4, variables en `src/brand/tokens.css`)
Lenguaje visual tomado de una referencia didáctica que construyó el dueño del proyecto: fondo marino con cuadrícula tenue, una palabra clave en naranja, tarjetas blancas de borde fino, tres colores con función, y del objeto al número en tres pasos. Solo se adopta el estilo, no su marca ni su contenido.

| Familia | Hex | Función |
|---|---|---|
| Marino `--marino` / `--marino-oscuro` | #003B87 / #00296B | Estructura: hero, cabecera, tarjeta «Calcula», enlaces y texto de énfasis |
| Tinta `--tinta` | #0A1F44 | Texto principal (15,3:1 sobre papel) y texto sobre naranja |
| Papel `--papel` | #F5F8FD | Fondo con cuadrícula azul claro; tarjetas en blanco |
| Naranja `--naranja` / `--naranja-fuerte` / `--naranja-texto` | #FF6A00 / #E65F00 / #B34600 | Acción (botones) y foco. Texto naranja sobre claro solo con `--naranja-texto` |
| Azul `--azul` | #139ED4 a marino | Ruta **Relación de dependencia** (frías): 8 pasos de #139ED4 a #003B87, círculo |
| Ámbar `--ambar` | #FDB731 a #C24E00 | Ruta **Empresa propia** (cálidas): 8 pasos, hexágono |
| Verde `--bien` / `--bien-texto` | #5C8A00 (de #7EAF00) / #03613D | Hecho, bien |
| Naranja oscuro `--atencion` | #C24E00 / #8F3A00 texto | Con calma, atención |
| Rojo `--peligro` | #B3141F / #8C0F18 texto | Peligro; distinto del naranja a propósito (tono rojo, no ámbar) |

### Por qué esta paleta
- **Marino** da la estructura y el hero; contrasta 10,6:1 con blanco, así que el texto del hero y de la tarjeta «Calcula» es seguro.
- **Naranja** es la acción: llama el ojo y se asocia a «toca aquí». Problema medido: **blanco sobre #FF6A00 da 2,87:1 y no pasa**. Por eso los botones llevan **texto tinta** (5,66:1), nunca blanco. El naranja solo es texto cuando es grande (la palabra clave del hero, el resultado de «Calcula»: 3,7 a 4,8:1 sobre marino) o con `--naranja-texto` sobre claro.
- **Foco**: naranja contra papel da solo 2,7:1, así que el anillo es doble: marino (2 px) por dentro y naranja (3 px) por fuera. Visible en fondos claros y oscuros.
- **Azul vs ámbar** separa las dos rutas por tono (frío / cálido) **y** por forma (círculo / hexágono), nunca solo por color. Dentro de cada ruta, el nivel sube de claro a oscuro y siempre lleva su número.
- **Verde y rojo se reservan para estado**; los billetes y monedas de las ilustraciones usan ámbar y trazo tinta para no confundirse con «hecho».
- Cada paleta de nivel se **calcula** en `scripts/gen-niveles.mjs` (acento, fondo al 12 %, texto ≥ 4,5, borde ≥ 3, color del número ≥ 3) y el script falla si algún par no cumple.

### Contraste (WCAG AA; calculado con `npm run contraste`, 149 pares, 0 fallos; tabla en `docs/contraste.md`)
- Tinta sobre papel 15,3 · blanco sobre marino 10,6 · marino sobre papel 10,0
- Tinta sobre naranja 5,66 (botón) · naranja sobre marino oscuro 4,78 / sobre marino 3,70 (solo texto grande)
- Textos de nivel (16 paletas): mínimo 4,51 sobre su fondo; bordes mínimo 3,00; número de insignia ≥ 3
- **No usar**: blanco sobre naranja, naranja como texto pequeño sobre marino o sobre claro, #139ED4 o #FDB731 como texto.
- El color nunca es el único portador de significado: iconos, números, formas y texto acompañan siempre.

## Tipografía
**Josefin Sans** variable, autoalojada (`@fontsource-variable/josefin-sans`, sin CDN, funciona offline). Geométrica y muy legible en grande. Base 14 px (ajustable en /perfil: 13, 14 o 16 px). Pesos hasta 700. Kicker en versalitas con espaciado ancho. Títulos con `text-wrap: balance`. Cifras con `tabular-nums`.

## Lenguaje visual
- **Cabecera** marino con cuadrícula tenue y logo claro; **hero** con «Tus números, <naranja>claros</naranja>.».
- **Fondo** de papel con cuadrícula azul claro; **tarjetas** blancas, borde fino, radio 16-22 px.
- **Botones** grandes (≥ 52 px), naranja con sombra inferior; secundarios blancos con borde marino.
- **Tira «Del sobre al número»** en cada nivel: 1 Mira (ilustración propia del nivel) → 2 Dibuja (diagrama) → 3 Calcula (la cuenta con tu dato, p. ej. $510 × 9,45 % = $48,20). En móvil se apila con flechas ↓. Capa principal ≤ 25 palabras; «Profundizar» queda plegado.
- 16 ilustraciones en `src/visual/Mira.tsx`, cada una con título accesible.

## Logo
Cuadrado redondeado marino con un cuadro blanco abierto y un check naranja que sale por la esquina: «cuadrar».
- `src/assets/brand/icono.svg`, `logo-horizontal.svg` (el wordmark usa Josefin Sans; en la app se renderiza con el componente `Logo`), `icono-maskable.svg`.
- Copias para web en `public/`. PNG (192, 512, maskable 512, apple-touch 180) con `node scripts/make-icons.mjs` (usa `sharp`, solo para build); los PNG están commiteados. `theme-color` y manifest: #003B87.
- Zona de respeto: la mitad del alto del icono. En fondo marino se usa la variante `claro` (borde blanco).

## Tono
Cercano, didáctico, de tú, español de Ecuador sin jerga. Optimista, pero honesto con las alertas: dice qué pasa y qué hacer.

### Microcopy
- Bienvenida: "Cuéntanos de tu negocio. Con los números de un mes típico armamos tu diagnóstico."
- Estado vacío: "Aquí verás tu resultado. Escribe el precio de venta y te mostramos cuánto ganas."
- Alerta: "Tu efectivo cubre solo 8 días de gastos. Apunta a un colchón de 30 a 60 días."
- Desbloqueo suave: "Te recomendamos completar primero el nivel 1. Puedes mirar este nivel igual."
- Norma: "La norma cambia: revisa la fecha y confirma en la fuente oficial."
- Evitar: "Debe", "error crítico", siglas sin explicar, tecnicismos.

## Componentes
`Card`, `Badge`, `ProgressBar`, `LevelNode`, `EstadoVacio`, `Icon`, `Logo`. Botones ≥ 48 px de alto; navegación inferior de 5 ítems.

## Entorno «Mi negocio» (v5)
Cabecera, hero, botones secundarios, nav activa y papel pasan a naranja profundo (#7A3000 a #B34600), ámbar para la palabra clave y papel cálido #FFF7EC con carbón cálido #2B1708. Estados verde y rojo y el botón naranja de acción no cambian. Pares verificados en `scripts/contraste.mjs` (prefijo «Entorno»).
