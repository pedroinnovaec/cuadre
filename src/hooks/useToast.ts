import { createContext, useContext } from 'react';

export type TonoAviso = 'bien' | 'info';
export type Avisar = (texto: string, tono?: TonoAviso) => void;

export const ContextoToast = createContext<Avisar>(() => undefined);

/** Retroalimentación inmediata: `avisar('Guardado')` muestra un aviso corto que el lector de pantalla anuncia. */
export function useToast(): Avisar {
  return useContext(ContextoToast);
}
