/** Validación de lo guardado en localStorage: nunca confiar en lo que hay ahí. */
import type { PerfilNegocio } from '../core';

export type Sanear<T> = (crudo: unknown) => T | null;

export const esObjeto = (x: unknown): x is Record<string, unknown> =>
  typeof x === 'object' && x !== null && !Array.isArray(x);

/** Número finito y no negativo; si no, 0. */
export const numeroSeguro = (x: unknown, defecto = 0): number =>
  typeof x === 'number' && Number.isFinite(x) && x >= 0 ? x : defecto;

/** Mapa id -> booleano; descarta cualquier otra cosa. */
export function mapaBooleano(x: unknown): Record<string, boolean> | null {
  if (!esObjeto(x)) return null;
  const salida: Record<string, boolean> = {};
  for (const [k, v] of Object.entries(x)) if (typeof v === 'boolean') salida[k] = v;
  return salida;
}

/** Combina lo guardado con el valor inicial solo si tiene la misma forma básica. */
export function sanearGenerico<T>(inicial: T): Sanear<T> {
  return (crudo) => {
    if (Array.isArray(inicial)) return Array.isArray(crudo) ? (crudo as T) : null;
    if (esObjeto(inicial)) {
      if (!esObjeto(crudo)) return null;
      const salida: Record<string, unknown> = { ...inicial };
      for (const [k, v] of Object.entries(inicial)) {
        const g = crudo[k];
        if (g === undefined) continue;
        if (typeof g === typeof v && (g === null) === (v === null) && Array.isArray(g) === Array.isArray(v)) salida[k] = g;
      }
      return salida as T;
    }
    return typeof crudo === typeof inicial ? (crudo as T) : null;
  };
}

export function sanearPerfil(vacio: PerfilNegocio): Sanear<PerfilNegocio> {
  return (crudo) => {
    if (!esObjeto(crudo)) return null;
    const p = { ...vacio };
    for (const k of Object.keys(vacio) as (keyof PerfilNegocio)[]) {
      if (k === 'nombre') p.nombre = typeof crudo.nombre === 'string' ? crudo.nombre.slice(0, 80) : '';
      else (p as unknown as Record<string, number>)[k] = numeroSeguro(crudo[k]);
    }
    return p;
  };
}
