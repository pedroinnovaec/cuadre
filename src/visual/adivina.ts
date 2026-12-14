/** Opciones de «adivina antes de ver»: la respuesta y dos cercanas (la mitad y el doble). Sin React. */

/** Lee una cifra de dinero como las escribe `cifra()` ($48,20; $1.234; $-5). Otra cosa (1/2, 2/4) devuelve null. */
export function leerDinero(t: string): number | null {
  const m = /^\$(-?)([\d.]+(?:,\d+)?)$/.exec(t.trim());
  if (!m) return null;
  const v = Number(m[2].replace(/\./g, '').replace(',', '.'));
  return Number.isFinite(v) ? (m[1] ? -v : v) : null;
}

const r2 = (x: number) => Math.round(x * 100) / 100;

/** null si no tiene sentido adivinar (no es dinero, es cero o negativo). */
export function opcionesAdivina(resultado: string): { correcta: number; valores: number[] } | null {
  const v = leerDinero(resultado);
  if (v === null || v <= 0) return null;
  const correcta = r2(v);
  const dif = [r2(v / 2), r2(v * 2)].filter((x) => x > 0 && x !== correcta);
  if (dif.length < 2) return null;
  const todos = [correcta, ...dif];
  // Orden estable que no deja la correcta siempre en el mismo lugar.
  const k = Math.floor(correcta) % 3;
  const orden = [...todos.slice(k), ...todos.slice(0, k)];
  return { correcta, valores: orden };
}
