// Utilidades de color y contraste WCAG 2.x (sin dependencias).
export const hex2rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const rgb2hex = (c) => '#' + c.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('').toUpperCase();
const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
export const lum = (h) => { const [r, g, b] = hex2rgb(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
export const mix = (a, b, t) => { const A = hex2rgb(a), B = hex2rgb(b); return rgb2hex(A.map((v, i) => v + (B[i] - v) * t)); };
/** Oscurece (mezcla con negro) en pasos hasta que `ratio(color, contra) >= min` para todos los fondos dados. */
export function oscurecerHasta(color, fondos, min, negro = '#000000') {
  for (let t = 0; t <= 1.0001; t += 0.01) { const c = mix(color, negro, t); if (fondos.every((f) => ratio(c, f) >= min)) return c; }
  return negro;
}
