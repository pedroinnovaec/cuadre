import { useMemo } from 'react';
import { PARAMETROS_2026, calcularDependencia, type ResultadoDependencia } from '../core';
import { esObjeto, numeroSeguro, type Sanear } from '../lib/storage';
import { useLocalStorage } from './useLocalStorage';

export const CATEGORIAS_GASTO = [
  { id: 'vivienda', nombre: 'Vivienda' },
  { id: 'educacion', nombre: 'Educación' },
  { id: 'salud', nombre: 'Salud' },
  { id: 'alimentacion', nombre: 'Alimentación' },
  { id: 'vestimenta', nombre: 'Vestimenta' },
  { id: 'turismo', nombre: 'Turismo' },
] as const;
export type CategoriaGasto = (typeof CATEGORIAS_GASTO)[number]['id'];

export interface DatosSueldo {
  sueldo: number;
  sbu: 2026 | 2027;
  cargas: number;
  gastos: Record<CategoriaGasto, number>; // USD al mes
  noveno: number;
}

export const SUELDO_VACIO: DatosSueldo = {
  sueldo: 0, sbu: 2026, cargas: 0, noveno: 1,
  gastos: { vivienda: 0, educacion: 0, salud: 0, alimentacion: 0, vestimenta: 0, turismo: 0 },
};

export const SBU_POR_ANIO: Record<2026 | 2027, number> = { 2026: PARAMETROS_2026.sbu.valor, 2027: 500 };

export const sanearSueldo: Sanear<DatosSueldo> = (x) => {
  if (!esObjeto(x)) return null;
  const g = esObjeto(x.gastos) ? x.gastos : {};
  const gastos = { ...SUELDO_VACIO.gastos };
  for (const c of CATEGORIAS_GASTO) gastos[c.id] = numeroSeguro(g[c.id]);
  return {
    sueldo: numeroSeguro(x.sueldo),
    sbu: x.sbu === 2027 ? 2027 : 2026,
    cargas: Math.min(5, Math.trunc(numeroSeguro(x.cargas))),
    noveno: Math.min(9, Math.trunc(numeroSeguro(x.noveno, 1))),
    gastos,
  };
};

export const gastoMensualTotal = (g: DatosSueldo['gastos']) => Object.values(g).reduce((a, b) => a + b, 0);

/** Cálculo de dependencia a partir de lo que el usuario escribió. */
export function resultadoSueldo(d: DatosSueldo): ResultadoDependencia {
  return calcularDependencia({
    sueldoMensual: d.sueldo,
    cargas: d.cargas,
    gastosAnuales: gastoMensualTotal(d.gastos) * 12,
    parametros: { ...PARAMETROS_2026, sbu: { ...PARAMETROS_2026.sbu, valor: SBU_POR_ANIO[d.sbu] } },
  });
}

export function useSueldo() {
  const [datos, setDatos, borrar] = useLocalStorage<DatosSueldo>('cuadre.sueldo', SUELDO_VACIO, sanearSueldo);
  const resultado = useMemo(() => resultadoSueldo(datos), [datos]);
  return { datos, setDatos, resultado, borrar };
}

export function useVentas() {
  return useLocalStorage<number>('cuadre.ventas', 0, (x) => (typeof x === 'number' ? numeroSeguro(x) : null));
}
