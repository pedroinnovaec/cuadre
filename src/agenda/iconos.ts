import type { NombreIcono } from '../components/Icon';
import type { TipoFecha, Urgencia } from '../core/agenda';

/** Pictograma por tipo de fecha (reutiliza los íconos de la app). */
export const ICONO_TIPO: Record<TipoFecha, NombreIcono> = {
  renta: 'tributario', 'iva-mensual': 'precio', 'iva-semestral': 'precio', 'rimpe-anual': 'bandera',
  patente: 'negocio', documento: 'libro', 'rimpe-3-anios': 'bandera', personalizada: 'reloj',
};
/** Urgencia siempre con ícono y texto. */
export const ICONO_URGENCIA: Record<Urgencia, NombreIcono> = { ok: 'check', pronto: 'reloj', urgente: 'alerta' };
