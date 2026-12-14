/**
 * Medidor «Tranquilidad»: sube cada vez que marcas una fecha como cumplida. No baja ni castiga:
 * es una recompensa por la conducta, no un puntaje de riesgo. Se guarda solo en el dispositivo.
 */
import { esObjeto, type Sanear } from './storage';

export interface EstadoTranquilidad {
  /** clave de la fecha (id@AAAA-MM-DD) -> día en que la marcaste cumplida. */
  cumplidas: Record<string, string>;
}
export const TRANQUILIDAD_VACIA: EstadoTranquilidad = { cumplidas: {} };
/** Con 5 fechas cumplidas el medidor está lleno. */
export const FECHAS_PARA_LLENAR = 5;

export const claveFecha = (id: string, fecha: string) => `${id}@${fecha}`;

export const sanearTranquilidad: Sanear<EstadoTranquilidad> = (x) => {
  if (!esObjeto(x) || !esObjeto(x.cumplidas)) return null;
  const cumplidas: Record<string, string> = {};
  for (const [k, v] of Object.entries(x.cumplidas).slice(0, 200)) {
    if (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && k.length <= 80) cumplidas[k] = v;
  }
  return { cumplidas };
};

export function marcarCumplida(e: EstadoTranquilidad, clave: string, hoyIso: string): EstadoTranquilidad {
  return e.cumplidas[clave] ? e : { cumplidas: { ...e.cumplidas, [clave]: hoyIso } };
}

export type Etapa = 'semilla' | 'brote' | 'planta' | 'arbol';
export interface NivelTranquilidad { cumplidas: number; porcentaje: number; etapa: Etapa; etapaTexto: string }

export function nivelTranquilidad(e: EstadoTranquilidad): NivelTranquilidad {
  const n = Object.keys(e.cumplidas).length;
  const porcentaje = Math.min(100, Math.round((n / FECHAS_PARA_LLENAR) * 100));
  const etapa: Etapa = n === 0 ? 'semilla' : n < 3 ? 'brote' : n < FECHAS_PARA_LLENAR ? 'planta' : 'arbol';
  const etapaTexto = { semilla: 'Semilla', brote: 'Brote', planta: 'Planta', arbol: 'Árbol' }[etapa];
  return { cumplidas: n, porcentaje, etapa, etapaTexto };
}
