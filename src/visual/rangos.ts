import { PARAMETROS_2026, TOPES_RIMPE } from '../core';
import { fmtMoneda } from '../lib/format';
import { sueldoParaBase } from '../ruta/rutas';
import type { RutaId } from '../brand/nivelIconos';

const M = (n: number) => fmtMoneda(Math.round(n), true);

/** Rango solo con números para el nodo de la ruta (sueldo al mes en dependencia; ventas al año en empresa). Sin palabras. */
export function rangoCorto(ruta: RutaId, numero: number): string | null {
  const t = PARAMETROS_2026.tabla;
  if (ruta === 'empresa') return numero === 4 ? `≤ ${M(TOPES_RIMPE.emprendedor.valor)}` : null;
  switch (numero) {
    case 1: case 2: case 3: return `${M(0)} – ${M(sueldoParaBase(t[0].hasta))}`;
    case 4: return `${M(sueldoParaBase(t[1].desde))} – ${M(sueldoParaBase(t[1].hasta))}`;
    case 5: return `${M(sueldoParaBase(t[2].desde))} – ${M(sueldoParaBase(t[3].hasta))}`;
    case 6: return `${M(sueldoParaBase(t[4].desde))} – ${M(sueldoParaBase(t[5].hasta))}`;
    case 7: return `${M(sueldoParaBase(t[6].desde))}+`;
    default: return null;
  }
}
