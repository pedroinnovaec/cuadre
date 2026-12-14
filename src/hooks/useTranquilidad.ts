import { useCallback, useMemo } from 'react';
import { TRANQUILIDAD_VACIA, claveFecha, marcarCumplida, nivelTranquilidad, sanearTranquilidad, type EstadoTranquilidad } from '../lib/tranquilidad';
import { useLocalStorage } from './useLocalStorage';

/**
 * Tranquilidad: sube con fechas cumplidas (guardado local en 'cuadre.tranquilidad').
 * Agenda puede usarlo: `const { cumplir, estaCumplida } = useTranquilidad(); cumplir(f.id, f.fecha)`.
 */
export function useTranquilidad() {
  const [estado, setEstado] = useLocalStorage<EstadoTranquilidad>('cuadre.tranquilidad', TRANQUILIDAD_VACIA, sanearTranquilidad);
  const cumplir = useCallback((id: string, fecha: string) => setEstado((e) => marcarCumplida(e, claveFecha(id, fecha), new Date().toISOString().slice(0, 10))), [setEstado]);
  const estaCumplida = useCallback((id: string, fecha: string) => !!estado.cumplidas[claveFecha(id, fecha)], [estado]);
  const nivel = useMemo(() => nivelTranquilidad(estado), [estado]);
  return { estado, nivel, cumplir, estaCumplida };
}
