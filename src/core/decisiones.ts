/**
 * Decisiones: cuentas puras que usa la sección «Decide». Los umbrales son reglas prácticas
 * DIDÁCTICAS (no son norma ni política de ninguna entidad).
 */
import { cuotaFrancesa, relacionCuotaIngreso, type NivelCarga } from './bancos';

export type Veredicto = 'adelante' | 'con-cuidado' | 'mejor-no';

export interface EntradaPrestamo {
  monto: number;
  meses: number;
  tasaEfectivaAnual: number;
  ingresoMensual: number;
  /** Cuotas que ya pagas cada mes (otras deudas). */
  otrasCuotas: number;
}

export interface ResultadoPrestamo {
  cuota: number;
  intereses: number;
  totalPagado: number;
  /** (cuota nueva + otras cuotas) / ingreso. Infinity si no hay ingreso. */
  ratio: number;
  nivel: NivelCarga;
  veredicto: Veredicto;
}

export function evaluarPrestamo(e: EntradaPrestamo): ResultadoPrestamo | null {
  if (!(e.monto > 0) || !(e.meses > 0)) return null;
  const cuota = cuotaFrancesa(e.monto, e.tasaEfectivaAnual, e.meses);
  const intereses = cuota * e.meses - e.monto;
  const { ratio, nivel } = relacionCuotaIngreso(cuota + Math.max(0, e.otrasCuotas), e.ingresoMensual);
  const veredicto: Veredicto = nivel === 'comodo' ? 'adelante' : nivel === 'ajustado' ? 'con-cuidado' : 'mejor-no';
  return { cuota, intereses, totalPagado: cuota * e.meses, ratio, nivel, veredicto };
}

/** Si pagas una deuda, «ganas» su tasa. Si ahorras, ganas el rendimiento. Gana la tasa más alta. */
export function deudaOAhorro(tasaDeuda: number, rendimientoAhorro: number): 'pagar-deuda' | 'ahorrar' | 'igual' {
  if (Math.abs(tasaDeuda - rendimientoAhorro) < 0.005) return 'igual';
  return tasaDeuda > rendimientoAhorro ? 'pagar-deuda' : 'ahorrar';
}

/** Requisitos de aportes al IESS para préstamos del BIESS (por confirmar en biess.fin.ec). */
export const REQUISITOS_APORTES = {
  quirografario: { total: 12, consecutivas: 6 },
  hipotecario: { total: 36, consecutivas: 12 },
} as const;

export interface Elegibilidad { ok: boolean; faltanTotal: number; faltanConsecutivas: number }

export function elegibilidadIess(aportesTotales: number, aportesConsecutivos: number) {
  const ev = (r: { total: number; consecutivas: number }): Elegibilidad => {
    const faltanTotal = Math.max(0, r.total - aportesTotales);
    const faltanConsecutivas = Math.max(0, r.consecutivas - aportesConsecutivos);
    return { ok: faltanTotal === 0 && faltanConsecutivas === 0, faltanTotal, faltanConsecutivas };
  };
  return { quirografario: ev(REQUISITOS_APORTES.quirografario), hipotecario: ev(REQUISITOS_APORTES.hipotecario) };
}
