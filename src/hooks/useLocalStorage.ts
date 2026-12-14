import { useCallback, useEffect, useState } from 'react';
import { sanearGenerico, type Sanear } from '../lib/storage';

const EVENTO = 'cuadre:almacen';

/**
 * Estado persistente en localStorage. Lo guardado se valida: si está corrupto o tiene otra
 * forma, se usa el valor inicial (la app nunca se rompe por datos viejos o manipulados).
 */
export function useLocalStorage<T>(clave: string, inicial: T, sanear?: Sanear<T>) {
  const [valor, setValor] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(clave);
      if (raw === null) return inicial;
      const ok = (sanear ?? sanearGenerico(inicial))(JSON.parse(raw));
      return ok ?? inicial;
    } catch {
      return inicial;
    }
  });
  useEffect(() => {
    try {
      const nuevo = JSON.stringify(valor);
      if (localStorage.getItem(clave) === nuevo) return;
      localStorage.setItem(clave, nuevo);
      // Avisa a otras instancias del mismo hook (p. ej. Layout y /perfil) para que se mantengan iguales.
      window.dispatchEvent(new CustomEvent(EVENTO, { detail: clave }));
    } catch {
      /* almacenamiento no disponible */
    }
  }, [clave, valor]);
  useEffect(() => {
    const f = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== clave) return;
      try {
        const raw = localStorage.getItem(clave);
        if (raw === null) return;
        const ok = (sanear ?? sanearGenerico(inicial))(JSON.parse(raw));
        if (ok !== null) setValor((v) => (JSON.stringify(v) === raw ? v : ok));
      } catch { /* nada */ }
    };
    window.addEventListener(EVENTO, f);
    return () => window.removeEventListener(EVENTO, f);
  }, [clave, inicial, sanear]);
  const borrar = useCallback(() => {
    try { localStorage.removeItem(clave); } catch { /* nada */ }
    setValor(inicial);
  }, [clave, inicial]);
  return [valor, setValor, borrar] as const;
}

/** Borra todo lo que Cuadre guardó en este dispositivo. */
export function borrarDatosCuadre() {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith('mf.') || k.startsWith('cuadre.'))
      .forEach((k) => localStorage.removeItem(k));
  } catch { /* nada */ }
}
