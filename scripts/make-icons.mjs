// Genera los PNG de la PWA desde el SVG de marca. Uso: node scripts/make-icons.mjs
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const dir = new URL('../', import.meta.url);
const icono = await readFile(new URL('src/assets/brand/icono.svg', dir));
const mask = await readFile(new URL('src/assets/brand/icono-maskable.svg', dir));

const salidas = [
  ['public/icon-192.png', icono, 192, false],
  ['public/icon-512.png', icono, 512, false],
  ['public/icon-maskable-512.png', mask, 512, true],
  ['public/apple-touch-icon.png', mask, 180, true], // iOS redondea solo: va a sangre
];
for (const [ruta, svg, tam, sangre] of salidas) {
  let img = sharp(svg, { density: 384 }).resize(tam, tam);
  if (sangre) img = img.flatten({ background: '#003B87' });
  await img.png().toFile(new URL(ruta, dir).pathname);
  console.log('ok', ruta);
}
