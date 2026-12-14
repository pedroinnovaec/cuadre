#!/usr/bin/env node
// Verifica por cálculo (WCAG 2.x) todos los pares de color usados. Uso: node scripts/contraste.mjs [--md docs/contraste.md]
import { readFileSync, writeFileSync } from 'node:fs';
import { mix, ratio } from './color-lib.mjs';
import { PALETAS, paresDe } from './gen-niveles.mjs';

const css = readFileSync('src/brand/tokens.css', 'utf8');
const T = Object.fromEntries([...css.matchAll(/--([a-z-]+):\s*(#[0-9A-Fa-f]{6})/g)].map((m) => [m[1], m[2].toUpperCase()]));
const B = '#FFFFFF';
const N = 4.5, G = 3; // normal, grande/gráfico
/** [descripción, primer plano, fondo, mínimo] */
const PARES = [
  ['Texto principal (tinta) sobre papel', T.tinta, T.papel, N], ['Tinta sobre blanco', T.tinta, B, N],
  ['Texto secundario sobre papel', T['tinta-suave'], T.papel, N], ['Texto secundario sobre blanco', T['tinta-suave'], B, N], ['Texto secundario sobre fondo marino suave', T['tinta-suave'], T['marino-fondo'], N],
  ['Enlace/marino sobre papel', T.marino, T.papel, N], ['Marino sobre blanco', T.marino, B, N], ['Marino sobre marino-fondo', T.marino, T['marino-fondo'], N],
  ['Blanco sobre marino (hero, tarjeta Calcula)', B, T.marino, N], ['Blanco sobre marino oscuro', B, T['marino-oscuro'], N],
  ['Palabra clave naranja sobre marino (texto grande ≥ 24 px)', T.naranja, T.marino, G], ['Naranja sobre marino oscuro (resultado grande)', T.naranja, T['marino-oscuro'], G],
  ['Naranja sobre marino oscuro (estricto, texto normal)', T.naranja, T['marino-oscuro'], N],
  ['Botón: tinta sobre naranja', T.tinta, T.naranja, N], ['Botón hover: tinta sobre naranja fuerte', T.tinta, T['naranja-fuerte'], N],
  ['Texto naranja seguro sobre blanco', T['naranja-texto'], B, N], ['Texto naranja seguro sobre papel', T['naranja-texto'], T.papel, N], ['Texto naranja seguro sobre naranja-fondo', T['naranja-texto'], T['naranja-fondo'], N],
  ['Tinta sobre naranja-fondo (aviso)', T.tinta, T['naranja-fondo'], N],
  ['Foco: naranja sobre papel (anillo exterior)', T.naranja, T.papel, 2.5], ['Foco: marino sobre papel (anillo interior)', T.marino, T.papel, G], ['Foco: naranja sobre marino', T.naranja, T.marino, G],
  ['Borde de campo sobre blanco', T['linea-fuerte'], B, G],
  ['Azul de texto sobre blanco', T['azul-texto'], B, N], ['Azul de texto sobre azul-fondo', T['azul-texto'], T['azul-fondo'], N],
  ['Icono naranja sobre marino (menú, vacío)', T.naranja, T.marino, G],
  ['Estado bien: texto sobre su fondo', T['bien-texto'], T['bien-fondo'], N], ['Estado bien: texto sobre blanco', T['bien-texto'], B, N], ['Estado bien: borde sobre blanco', T.bien, B, G],
  ['Estado atención: texto sobre su fondo', T['atencion-texto'], T['atencion-fondo'], N], ['Estado atención: borde sobre blanco', T.atencion, B, G],
  ['Estado peligro: texto sobre su fondo', T['peligro-texto'], T['peligro-fondo'], N], ['Estado peligro: texto sobre blanco', T['peligro-texto'], B, N], ['Estado peligro: borde sobre blanco', T.peligro, B, G],
  ['Peligro frente a naranja (deben distinguirse; hay icono y texto)', T.peligro, T['atencion'], 1.0],
  ['Botón desactivado', '#4A5878', '#D3DAE8', N],
  ['Placeholder', '#5B6E94', B, N],
];
// ---- Entorno «Mi negocio» (src/brand/entorno.css): los tokens que redefine se leen de ese archivo ----
const cssE = readFileSync('src/brand/entorno.css', 'utf8');
const E = { ...T, ...Object.fromEntries([...cssE.matchAll(/--([a-z-]+):\s*(#[0-9A-Fa-f]{6})/g)].map((m) => [m[1], m[2].toUpperCase()])) };
const sobreSelector = (cab) => mix(cab, '#000000', 0.22); // el selector de la cabecera oscurece 22 % el degradado
PARES.push(
  ['Entorno: tinta (carbón cálido) sobre papel cálido', E.tinta, E.papel, N], ['Entorno: tinta sobre blanco', E.tinta, B, N],
  ['Entorno: texto secundario sobre papel cálido', E['tinta-suave'], E.papel, N], ['Entorno: texto secundario sobre blanco', E['tinta-suave'], B, N], ['Entorno: texto secundario sobre fondo suave', E['tinta-suave'], E['marino-fondo'], N],
  ['Entorno: enlace/estructura sobre papel cálido', E.marino, E.papel, N], ['Entorno: estructura sobre blanco (botón secundario)', E.marino, B, N], ['Entorno: estructura sobre fondo suave', E.marino, E['marino-fondo'], N],
  ['Entorno: blanco sobre estructura (marca, selector activo al revés)', B, E.marino, N],
  ['Entorno: blanco sobre cabecera, extremo oscuro (#7A3000)', B, E['cab-a'], N], ['Entorno: blanco sobre cabecera, extremo claro (#B34600)', B, E['cab-b'], N],
  ['Entorno: palabra clave ámbar sobre cabecera oscura (texto grande)', E.clave, E['cab-a'], G], ['Entorno: palabra clave ámbar sobre cabecera clara (texto grande)', E.clave, E['cab-b'], G],
  ['Entorno: blanco sobre selector oscurecido (extremo claro)', B, sobreSelector(E['cab-b']), N], ['Entorno: blanco sobre selector oscurecido (extremo oscuro)', B, sobreSelector(E['cab-a']), N],
  ['Entorno: selector activo (estructura sobre blanco)', E.marino, B, N],
  ['Entorno: nav activa, barra sobre blanco', E['nav-barra'], B, G],
  ['Entorno: borde de campo sobre blanco', E['linea-fuerte'], B, G],
  ['Entorno: tinta sobre naranja-fondo cálido', E.tinta, E['naranja-fondo'], N], ['Entorno: naranja de texto sobre papel cálido', T['naranja-texto'], E.papel, N], ['Entorno: naranja de texto sobre naranja-fondo cálido', T['naranja-texto'], E['naranja-fondo'], N],
  ['Entorno: botón, tinta cálida sobre naranja', E.tinta, T.naranja, N],
  ['Entorno: foco, estructura sobre papel cálido (anillo interior)', E.marino, E.papel, G],
  ['Entorno: estados sobre papel cálido, bien (texto)', T['bien-texto'], E.papel, N], ['Entorno: estados sobre papel cálido, peligro (texto)', T['peligro-texto'], E.papel, N], ['Entorno: estados sobre papel cálido, atención (texto)', T['atencion-texto'], E.papel, N],
  ['Entorno: aviso de atención, texto sobre su fondo', T['atencion-texto'], T['atencion-fondo'], N],
  ['Aviso emergente (toast): blanco sobre tinta, con dependencia', B, T.tinta, N], ['Aviso emergente: blanco sobre tinta cálida', B, E.tinta, N],
  ['Aviso emergente: icono naranja sobre tinta (gráfico)', T.naranja, T.tinta, G], ['Aviso emergente: icono ámbar sobre tinta cálida (gráfico)', E.clave, E.tinta, G],
  ['Sello discreto «por confirmar»: texto secundario sobre blanco', T['tinta-suave'], B, N], ['Sello ✓ verificado: texto sobre blanco', T['bien-texto'], B, N],
  ['Medidor Tranquilidad: marca blanca sobre verde', B, T['bien-texto'], N],
  // Pantallas nuevas: campana, Agenda y Crédito (cuota fija, semáforo, tasa, sello, hecho)
  ['Campana: número tinta sobre naranja (dependencia)', T.tinta, T.naranja, N], ['Campana: número tinta cálida sobre naranja (empresa)', E.tinta, T.naranja, N],
  ['Campana: borde blanco sobre cabecera (gráfico)', B, E['cab-a'], G],
  ['Crédito: cuota naranja grande sobre marino (dependencia)', T.naranja, T.marino, G], ['Crédito: cuota ámbar grande sobre estructura cálida (empresa)', E.clave, E.marino, G],
  ['Crédito: etiqueta blanca sobre marino (dependencia)', B, T.marino, N], ['Crédito: etiqueta blanca sobre estructura cálida (empresa)', B, E.marino, N],
  ['Crédito: A/B marino sobre blanco (cuota fija)', T.marino, B, N], ['Crédito: A/B estructura cálida sobre blanco (empresa)', E.marino, B, N],
  ['Crédito: barra, intereses naranja junto a capital marino (gráfico)', T.naranja, T.marino, G], ['Crédito: barra, intereses ámbar junto a capital cálido (empresa)', E.clave, E.marino, G],
  ['Crédito: aviso de tasa, atención sobre su fondo', T['atencion-texto'], T['atencion-fondo'], N],
  ['Crédito: ficha de entidad elegida, tinta sobre marino-fondo', T.tinta, T['marino-fondo'], N], ['Crédito: ficha elegida, tinta cálida sobre fondo cálido (empresa)', E.tinta, E['marino-fondo'], N],
  ['Crédito: consejo de Cuadri, tinta sobre naranja-fondo', T.tinta, T['naranja-fondo'], N], ['Crédito: consejo de Cuadri, tinta cálida sobre naranja-fondo cálido', E.tinta, E['naranja-fondo'], N],
  ['Agenda: «Hecho» verde sobre su fondo', T['bien-texto'], T['bien-fondo'], N],
  ['Agenda: mes de la fecha, estructura sobre marino-fondo', T.marino, T['marino-fondo'], N], ['Agenda: mes de la fecha, estructura cálida sobre fondo cálido (empresa)', E.marino, E['marino-fondo'], N],
  ['Agenda: texto secundario sobre marino-fondo (año)', T['tinta-suave'], T['marino-fondo'], N],
  ['Agenda: urgente, texto sobre su fondo', T['peligro-texto'], T['peligro-fondo'], N], ['Agenda: pronto, texto sobre su fondo', T['atencion-texto'], T['atencion-fondo'], N], ['Agenda: con tiempo, texto sobre su fondo', T['bien-texto'], T['bien-fondo'], N],
  ['Agenda: borde de tarjeta urgente sobre blanco (gráfico)', T.peligro, B, G], ['Agenda: borde de tarjeta pronto sobre blanco (gráfico)', T.atencion, B, G], ['Agenda: borde de tarjeta con tiempo sobre blanco (gráfico)', T.bien, B, G],
  ['Agenda: barra RIMPE, relleno marino sobre fondo suave (gráfico)', T.marino, T['marino-fondo'], G], ['Agenda: barra RIMPE, relleno cálido sobre fondo cálido (empresa)', E.marino, E['marino-fondo'], G],
  ['Agenda: etiquetas de avisos (meses) tinta secundaria sobre blanco', T['tinta-suave'], B, N], ['Agenda: etiquetas cálidas sobre blanco (empresa)', E['tinta-suave'], B, N],
  ['Ruta: enlace «Ver mis fechas» sobre blanco', T.marino, B, N], ['Ruta: enlace «Ver mis fechas» cálido sobre blanco (empresa)', E.marino, B, N],
  ['Adivina: texto blanco sobre marino oscuro', B, T['marino-oscuro'], N], ['Adivina: texto blanco sobre cabecera cálida clara', B, E['cab-b'], N],
);
for (const [ruta, pal] of Object.entries(PALETAS)) pal.forEach((p, i) => paresDe(p).forEach(([a, b, min, d]) => PARES.push([`${ruta} ${i}: ${d}`, a, b, min])));

let fallos = 0;
const filas = PARES.map(([d, a, b, min]) => { const r = ratio(a, b); const ok = r >= min; if (!ok) fallos++; return { d, a, b, min, r, ok }; });
for (const f of filas.filter((x) => !x.ok)) console.error(`FALLA ${f.d}: ${f.r.toFixed(2)} < ${f.min}`);
const mins = [...filas].sort((x, y) => x.r / x.min - y.r / y.min).slice(0, 10);
console.log(`${filas.length} pares; ${fallos} fallos.`);
console.log('Los 10 más justos:\n' + mins.map((f) => `  ${f.r.toFixed(2)} (mín ${f.min}) ${f.d}`).join('\n'));
const i = process.argv.indexOf('--md');
if (i > 0) {
  writeFileSync(process.argv[i + 1], `# Contraste calculado (WCAG 2.x)\n\nGenerado con \`node scripts/contraste.mjs --md docs/contraste.md\`. Mínimos: texto normal 4,5; texto grande o gráfico 3.\n\n| Par | Primer plano | Fondo | Razón | Mínimo | Resultado |\n|---|---|---|---|---|---|\n` +
    filas.map((f) => `| ${f.d} | ${f.a} | ${f.b} | ${f.r.toFixed(2)} | ${f.min} | ${f.ok ? 'cumple' : 'FALLA'} |`).join('\n') + '\n');
}
process.exit(fallos ? 1 : 0);
