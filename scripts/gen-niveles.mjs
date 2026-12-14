// Genera src/brand/niveles.css y src/brand/nivelIconos.ts.
// Paletas (v4): dependencia = 8 pasos de azul #139ED4 a marino #003B87 (frías); empresa = 8 pasos de ámbar #FDB731 a naranja quemado #C24E00 (cálidas).
// Los íconos siguen viniendo de docs/propuesta-rediseno.json. Cada paleta se calcula y se verifica aquí (si no cumple, falla).
import { readFileSync, writeFileSync } from 'node:fs';
import { mix, oscurecerHasta, ratio } from './color-lib.mjs';

const BLANCO = '#FFFFFF', TINTA = '#0A1F44';
const RUTAS = {
  dependencia: { desde: '#139ED4', hasta: '#003B87', ruta: 0 },
  empresa: { desde: '#FDB731', hasta: '#C24E00', ruta: 2 },
};
/** Paleta de un nivel: acento (relleno), fondo (tinte 12 %), texto (≥ 4,5 sobre blanco y fondo), borde (≥ 3 sobre blanco y fondo), sobre (color del número en la insignia). */
export function paleta(acento) {
  const fondo = mix(acento, BLANCO, 0.88);
  const texto = oscurecerHasta(acento, [BLANCO, fondo], 4.5);
  const borde = oscurecerHasta(acento, [BLANCO, fondo], 3);
  const sobre = ratio(BLANCO, acento) >= ratio(TINTA, acento) ? BLANCO : TINTA;
  return { acento, fondo, texto, borde, sobre };
}
export const PALETAS = {};
for (const [id, r] of Object.entries(RUTAS)) {
  PALETAS[id] = Array.from({ length: 8 }, (_, i) => paleta(mix(r.desde, r.hasta, i / 7)));
}
/** Pares (primer plano, fondo, mínimo, descripción) de cada paleta, para el verificador. */
export function paresDe(p) {
  return [
    [p.texto, BLANCO, 4.5, 'texto de nivel sobre blanco'], [p.texto, p.fondo, 4.5, 'texto de nivel sobre su fondo'],
    [TINTA, p.fondo, 4.5, 'tinta sobre fondo del nivel'], [TINTA, BLANCO, 4.5, 'tinta sobre blanco'],
    [p.sobre, p.acento, 3, 'número de la insignia sobre el acento (texto grande)'],
    [p.borde, BLANCO, 3, 'borde sobre blanco'], [p.borde, p.fondo, 3, 'borde sobre fondo del nivel'],
  ];
}

if (process.argv[1].endsWith('gen-niveles.mjs')) {
  const j = JSON.parse(readFileSync('docs/propuesta-rediseno.json', 'utf8'));
  let css = '/* GENERADO por scripts/gen-niveles.mjs (paletas calculadas, iconos de docs/propuesta-rediseno.json). No editar a mano. */\n';
  const iconos = {};
  let malos = 0;
  for (const [ruta, r] of Object.entries(j.rutas)) {
    const pal = PALETAS[ruta];
    const p2 = pal[RUTAS[ruta].ruta];
    css += `.ruta-${ruta} { --ruta-acento: ${p2.acento}; --ruta-fondo: ${p2.fondo}; --ruta-texto: ${p2.texto}; --ruta-borde: ${p2.borde}; --ruta-sobre: ${p2.sobre}; }\n`;
    iconos[ruta] = {};
    for (const n of r.niveles) {
      const p = pal[n.nivel];
      for (const [a, b, min, d] of paresDe(p)) if (ratio(a, b) < min) { malos++; console.error(`FALLA ${ruta} ${n.nivel}: ${d} ${ratio(a, b).toFixed(2)} < ${min}`); }
      css += `.nv-${ruta}-${n.nivel} { --n-acento: ${p.acento}; --n-fondo: ${p.fondo}; --n-texto: ${p.texto}; --n-borde: ${p.borde}; --n-sobre: ${p.sobre}; }\n`;
      iconos[ruta][n.nivel] = { nombre: n.icono_nombre, interior: n.icono_svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '') };
    }
  }
  if (malos) process.exit(1);
  writeFileSync('src/brand/niveles.css', css);
  writeFileSync('src/brand/nivelIconos.ts',
`// GENERADO por scripts/gen-niveles.mjs desde docs/propuesta-rediseno.json. No editar a mano.
export type RutaId = 'dependencia' | 'empresa';
export const NIVEL_ICONOS: Record<RutaId, Record<number, { nombre: string; interior: string }>> = ${JSON.stringify(iconos, null, 2)};
`);
  console.log('ok');
}
