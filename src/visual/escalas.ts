/** Escalas y posiciones de los diagramas. Funciones puras, sin React. */

export const acotar = (x: number, min: number, max: number) => Math.min(max, Math.max(min, Number.isFinite(x) ? x : min));

/** Posición 0..1 de un valor en una escala lineal de 0 a `max`. */
export function posLineal(valor: number, max: number): number {
  if (!(max > 0)) return 0;
  return acotar(valor / max, 0, 1);
}

/**
 * Escala por zonas: `cortes` son los límites crecientes (ej. [20000, 300000]) y `anchos` la fracción
 * de la barra de cada zona (una más que cortes; suman 1). La última zona llega hasta `techoUltima`.
 */
export function posPorZonas(valor: number, cortes: number[], anchos: number[], techoUltima: number): number {
  const v = Math.max(0, Number.isFinite(valor) ? valor : 0);
  let acum = 0;
  let desde = 0;
  for (let i = 0; i <= cortes.length; i++) {
    const hasta = i < cortes.length ? cortes[i] : techoUltima;
    if (v <= hasta || i === cortes.length) {
      const f = hasta > desde ? acotar((v - desde) / (hasta - desde), 0, 1) : 1;
      return acotar(acum + f * anchos[i], 0, 1);
    }
    acum += anchos[i];
    desde = hasta;
  }
  return 1;
}

/** Mapea 0..1 a un rango de píxeles. */
export const aPixeles = (p: number, ini: number, fin: number) => ini + acotar(p, 0, 1) * (fin - ini);

/** Altura (px) de una barra proporcional al valor máximo de la serie. */
export const alturaBarra = (valor: number, max: number, altoMax: number) => (max > 0 ? acotar(valor / max, 0, 1) * altoMax : 0);
