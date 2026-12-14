/** Proyección «si sigues así»: líneas de 12 meses a partir de lo que hoy escribes. Sin React. */

/** Saldos del mes 0 (hoy) al mes `meses`, sumando un flujo neto fijo cada mes. */
export function proyectarSaldo(inicial: number, flujoMensual: number, meses = 12): number[] {
  const n = Math.max(0, Math.min(60, Math.trunc(meses)));
  const salida: number[] = [Number.isFinite(inicial) ? inicial : 0];
  for (let i = 1; i <= n; i++) salida.push(salida[i - 1] + (Number.isFinite(flujoMensual) ? flujoMensual : 0));
  return salida;
}

/** Suma acumulada mes a mes (empieza en 0). */
export function acumulado(mensual: number[]): number[] {
  const out = [0];
  mensual.forEach((m, i) => out.push(out[i] + (Number.isFinite(m) ? m : 0)));
  return out;
}

/** Primer mes (1..meses) en que el saldo se vuelve negativo; null si no pasa. */
export function mesSinEfectivo(saldos: number[]): number | null {
  const i = saldos.findIndex((s, k) => k > 0 && s < 0);
  return i < 0 ? null : i;
}
