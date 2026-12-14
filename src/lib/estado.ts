import type { Estado } from '../core';
import type { NombreIcono } from '../components/Icon';

export const ETIQUETA_ESTADO: Record<Estado, string> = { bien: 'Bien', atencion: 'Atención', peligro: 'Peligro' };
export const ICONO_ESTADO: Record<Estado, NombreIcono> = { bien: 'check', atencion: 'alerta', peligro: 'peligro' };
