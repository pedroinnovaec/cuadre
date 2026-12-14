import type { PerfilNegocio } from '../core';
import { sanearPerfil } from '../lib/storage';
import { useLocalStorage } from './useLocalStorage';

export const PERFIL_VACIO: PerfilNegocio = {
  nombre: '',
  ventasMensuales: 0,
  costoVentasMensual: 0,
  costosFijosMensuales: 0,
  efectivoDisponible: 0,
  inventarioValor: 0,
  precioPromedio: 0,
  costoVariableUnitario: 0,
};

export const PERFIL_EJEMPLO: PerfilNegocio = {
  nombre: 'Tienda de barrio',
  ventasMensuales: 3000,
  costoVentasMensual: 2100,
  costosFijosMensuales: 600,
  efectivoDisponible: 800,
  inventarioValor: 1500,
  precioPromedio: 2.5,
  costoVariableUnitario: 1.75,
};

export const perfilCompleto = (p: PerfilNegocio) => p.ventasMensuales > 0 && p.precioPromedio > 0;

export function usePerfil() {
  return useLocalStorage<PerfilNegocio>('mf.perfil', PERFIL_VACIO, sanearPerfil(PERFIL_VACIO));
}
