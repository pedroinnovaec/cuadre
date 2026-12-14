import { useMemo } from 'react';
import { calcularDosIngresos, type ResultadoDosIngresos, type TipoVariable } from '../core';
import { esObjeto, numeroSeguro, type Sanear } from '../lib/storage';
import { useLocalStorage } from './useLocalStorage';
import { useSueldo, gastoMensualTotal } from './useSueldo';

export interface DatosDosIngresos {
  activo: boolean;
  tipo: TipoVariable;
  /** Ingreso variable de enero a diciembre (0 = sin dato). */
  meses: number[];
}
export const DOS_INGRESOS_VACIO: DatosDosIngresos = { activo: false, tipo: 'comisiones', meses: Array(12).fill(0) };

export const sanearDosIngresos: Sanear<DatosDosIngresos> = (x) => {
  if (!esObjeto(x)) return null;
  const crudos = Array.isArray(x.meses) ? x.meses : [];
  return {
    activo: x.activo === true,
    tipo: x.tipo === 'independiente' ? 'independiente' : 'comisiones',
    meses: Array.from({ length: 12 }, (_, i) => numeroSeguro(crudos[i])),
  };
};

/** Meses que se entregan al cálculo: hasta el último mes con dato (un 0 en medio sí cuenta como mes bajo). */
export function mesesIngresados(meses: number[]): number[] {
  let ultimo = -1;
  meses.forEach((m, i) => { if (m > 0) ultimo = i; });
  return meses.slice(0, ultimo + 1);
}

export function useDosIngresos() {
  const [datos, setDatos] = useLocalStorage<DatosDosIngresos>('cuadre.dosIngresos', DOS_INGRESOS_VACIO, sanearDosIngresos);
  const { datos: s } = useSueldo();
  const resultado = useMemo<ResultadoDosIngresos | null>(() => {
    if (!datos.activo || s.sueldo <= 0) return null;
    return calcularDosIngresos({
      sueldoFijo: s.sueldo, variableMensual: mesesIngresados(datos.meses), tipoVariable: datos.tipo,
      cargas: s.cargas, gastosAnuales: gastoMensualTotal(s.gastos) * 12,
    });
  }, [datos, s]);
  return { datos, setDatos, resultado };
}

/** Ventas que cambian cada mes (empresa): mismo formato de 12 meses. */
export interface VentasVariables { activo: boolean; meses: number[] }
export const VENTAS_VARIABLES_VACIAS: VentasVariables = { activo: false, meses: Array(12).fill(0) };
export const sanearVentasVariables: Sanear<VentasVariables> = (x) => {
  if (!esObjeto(x)) return null;
  const crudos = Array.isArray(x.meses) ? x.meses : [];
  return { activo: x.activo === true, meses: Array.from({ length: 12 }, (_, i) => numeroSeguro(crudos[i])) };
};
export function useVentasVariables() {
  return useLocalStorage<VentasVariables>('cuadre.ventasVariables', VENTAS_VARIABLES_VACIAS, sanearVentasVariables);
}
