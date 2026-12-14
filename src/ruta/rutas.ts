/** Rutas de aprendizaje: configuración, niveles y rangos que se mueven con tus datos. Sin React. */
import { NIVELES, NIVELES_DEPENDENCIA } from '../content/ecuador';
import type { Nivel } from '../content/ecuador/tipos';
import { PARAMETROS_2026, TOPES_RIMPE, type ResultadoDependencia } from '../core';
import { fmtMoneda } from '../lib/format';
import type { RutaId } from '../brand/nivelIconos';

export type { RutaId };
export const RUTA_IDS: RutaId[] = ['dependencia', 'empresa'];

export interface InfoRuta {
  id: RutaId;
  nombre: string;
  corto: string;
  forma: 'circulo' | 'hexagono';
  intro: string;
}

export const INFO_RUTAS: Record<RutaId, InfoRuta> = {
  dependencia: { id: 'dependencia', nombre: 'Relación de dependencia', corto: 'Con sueldo', forma: 'circulo', intro: 'Tu sueldo, tus aportes y tu impuesto, de 0 a 7.' },
  empresa: { id: 'empresa', nombre: 'Empresa propia', corto: 'Tu negocio', forma: 'hexagono', intro: 'Del RUC a la SAS, de 0 a 7.' },
};

export const esRutaId = (x: unknown): x is RutaId => x === 'dependencia' || x === 'empresa';

export function nivelesDe(ruta: RutaId): Nivel[] {
  return ruta === 'dependencia' ? NIVELES_DEPENDENCIA : NIVELES;
}

/** Busca un nivel por id en la ruta indicada (o en ambas). */
export function buscarNivel(id: string | undefined, ruta?: RutaId): { ruta: RutaId; nivel: Nivel; indice: number } | null {
  const orden: RutaId[] = ruta ? [ruta] : ['empresa', 'dependencia'];
  for (const r of orden) {
    const indice = nivelesDe(r).findIndex((n) => n.id === id);
    if (indice >= 0) return { ruta: r, nivel: nivelesDe(r)[indice], indice };
  }
  return null;
}

/** Sueldo mensual con el que la base imponible llega a `base` (inverso del cálculo simplificado). */
export const sueldoParaBase = (base: number) => base / (12 * (1 - PARAMETROS_2026.aportePersonal.valor));

/**
 * Línea corta de rango por nivel. En dependencia usa la tabla de renta, así los límites
 * son los reales de la fracción básica y de cada tramo.
 */
export function rangoNivel(ruta: RutaId, numero: number): string | null {
  const t = PARAMETROS_2026.tabla;
  if (ruta === 'dependencia') {
    switch (numero) {
      case 0: return 'Sin límites: aprende el vocabulario';
      case 1: return `Sueldo hasta ${fmtMoneda(sueldoParaBase(t[0].hasta))} al mes`;
      case 2: return 'Mismo rango, ahora con cargas familiares';
      case 3: return 'Mismo rango: aportes y beneficios';
      case 4: return `Sueldo de ${fmtMoneda(sueldoParaBase(t[1].desde))} a ${fmtMoneda(sueldoParaBase(t[1].hasta))}`;
      case 5: return `Sueldo de ${fmtMoneda(sueldoParaBase(t[2].desde))} a ${fmtMoneda(sueldoParaBase(t[3].hasta))}`;
      case 6: return `Sueldo de ${fmtMoneda(sueldoParaBase(t[4].desde))} a ${fmtMoneda(sueldoParaBase(t[5].hasta))}`;
      case 7: return `Sueldo desde ${fmtMoneda(sueldoParaBase(t[6].desde))}`;
      default: return null;
    }
  }
  if (numero === 4) return `Ventas hasta ${fmtMoneda(TOPES_RIMPE.emprendedor.valor, true)} al año`;
  return null;
}

/** Nivel de dependencia donde "estás" según el sueldo; null si no hay sueldo. */
export function nivelAqui(ruta: RutaId, r: ResultadoDependencia | null): number | null {
  if (ruta !== 'dependencia' || !r || r.sueldo <= 0) return null;
  return r.nivel;
}

/** Temas de un nivel: lecciones + entregable. */
export function temasDeNivel(n: Nivel, leidas: Record<string, boolean>, entregable: boolean): { hechos: number; total: number } {
  const total = n.lecciones.length + 1;
  const hechos = n.lecciones.filter((l) => leidas[l.id]).length + (entregable ? 1 : 0);
  return { hechos, total };
}
