import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import {
  PROGRESO_VACIO, completarNivel, iniciarNivel, marcarEntregable, reabrirNivel, sanearProgreso,
} from '../ruta/progreso';
import type { ProgresoRuta } from '../ruta/progreso';
import type { RutaId } from '../brand/nivelIconos';

/** Clave de almacenamiento por ruta. La ruta de empresa conserva la clave histórica. */
export const claveRuta = (ruta: RutaId) => (ruta === 'empresa' ? 'cuadre.ruta' : 'cuadre.ruta.dependencia');

/** Progreso de una ruta, guardado por separado en localStorage. */
export function useRuta(ruta: RutaId = 'empresa') {
  const [progreso, setProgreso, borrar] = useLocalStorage<ProgresoRuta>(claveRuta(ruta), PROGRESO_VACIO, sanearProgreso);
  const entregable = useCallback((id: string, v: boolean) => setProgreso((p) => marcarEntregable(p, id, v)), [setProgreso]);
  const completar = useCallback((id: string) => setProgreso((p) => completarNivel(p, id)), [setProgreso]);
  const reabrir = useCallback((id: string) => setProgreso((p) => reabrirNivel(p, id)), [setProgreso]);
  const iniciar = useCallback((id: string) => setProgreso((p) => iniciarNivel(p, id)), [setProgreso]);
  return { progreso, entregable, completar, reabrir, iniciar, reiniciar: borrar };
}

/** Lecciones leídas (global). */
export function useLeidas() {
  const [leidas, setLeidas] = useLocalStorage<Record<string, boolean>>('cuadre.leidas', {}, (x) => {
    if (typeof x !== 'object' || x === null || Array.isArray(x)) return null;
    return Object.fromEntries(Object.entries(x).filter(([, v]) => typeof v === 'boolean'));
  });
  const marcar = useCallback((id: string) => setLeidas((p) => (p[id] ? p : { ...p, [id]: true })), [setLeidas]);
  return { leidas, marcar };
}
