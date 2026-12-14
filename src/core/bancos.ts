/**
 * Simuladores de crédito (cuota francesa). Matemática pura; las tasas reales de cada
 * entidad viven en src/content/ecuador/bancos.ts y son datos editables.
 */

/** Cifra con fuente. valor null = desconocido, el usuario puede cargarlo. */
export interface ParametroNulo { valor: number | null; fuente: string; verificado: boolean }

/** Convierte TEA (0.2205) a tasa mensual efectiva. */
export const teaAMensual = (tea: number): number => Math.pow(1 + tea, 1 / 12) - 1;
/** Convierte tasa mensual efectiva a TEA. */
export const mensualATea = (m: number): number => Math.pow(1 + m, 12) - 1;

export function cuotaFrancesa(monto: number, tasaEfectivaAnual: number, meses: number): number {
  if (!(monto > 0) || !(meses > 0)) return 0;
  const i = teaAMensual(Math.max(0, tasaEfectivaAnual));
  return i === 0 ? monto / meses : (monto * i) / (1 - Math.pow(1 + i, -meses));
}

export interface FilaAmortizacion { mes: number; cuota: number; interes: number; capital: number; saldo: number }

export function tablaAmortizacion(monto: number, tasaEfectivaAnual: number, meses: number): FilaAmortizacion[] {
  const cuota = cuotaFrancesa(monto, tasaEfectivaAnual, meses);
  const i = teaAMensual(Math.max(0, tasaEfectivaAnual));
  const filas: FilaAmortizacion[] = [];
  let saldo = monto;
  for (let k = 1; k <= meses; k++) {
    const interes = saldo * i;
    const capital = k === meses ? saldo : cuota - interes;
    saldo = k === meses ? 0 : saldo - capital;
    filas.push({ mes: k, cuota: capital + interes, interes, capital, saldo });
  }
  return filas;
}

export function costoTotalIntereses(monto: number, tasaEfectivaAnual: number, meses: number): number {
  return cuotaFrancesa(monto, tasaEfectivaAnual, meses) * meses - monto;
}

export interface OfertaCredito {
  nombre: string;
  monto: number;
  tasaEfectivaAnual: number;
  meses: number;
  /** Gastos de una sola vez (comisiones, seguros iniciales) en dólares. Opcional. */
  gastosIniciales?: number;
}
export interface ResultadoOferta {
  nombre: string;
  cuota: number;
  intereses: number;
  gastosIniciales: number;
  costoTotal: number;
  totalPagado: number;
  esLaMasBarata: boolean;
}

/** Compara 2 o 3 ofertas (acepta más). La más barata = menor costo total (intereses + gastos). */
export function compararOfertas(ofertas: OfertaCredito[]): ResultadoOferta[] {
  const r = ofertas.map((o) => {
    const cuota = cuotaFrancesa(o.monto, o.tasaEfectivaAnual, o.meses);
    const intereses = cuota * o.meses - o.monto;
    const g = o.gastosIniciales ?? 0;
    return { nombre: o.nombre, cuota, intereses, gastosIniciales: g, costoTotal: intereses + g, totalPagado: o.monto + intereses + g, esLaMasBarata: false };
  });
  const min = Math.min(...r.map((x) => x.costoTotal));
  r.forEach((x) => { x.esLaMasBarata = x.costoTotal === min; });
  return r;
}

export type NivelCarga = 'comodo' | 'ajustado' | 'riesgoso';
/** Umbrales de regla práctica DIDÁCTICA (no son norma ni política de ningún banco). */
export const UMBRALES_CUOTA_INGRESO = { comodo: 0.2, ajustado: 0.35 };

export function relacionCuotaIngreso(cuota: number, ingresoMensual: number, umbrales = UMBRALES_CUOTA_INGRESO) {
  const ratio = ingresoMensual > 0 ? cuota / ingresoMensual : Infinity;
  const nivel: NivelCarga = ratio <= umbrales.comodo ? 'comodo' : ratio <= umbrales.ajustado ? 'ajustado' : 'riesgoso';
  return { ratio, porcentaje: ratio * 100, nivel };
}
