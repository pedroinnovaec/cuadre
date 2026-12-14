import type { ReactNode } from 'react';
import { Icon, type NombreIcono } from './Icon';

export type TonoBadge = 'bien' | 'atencion' | 'peligro' | 'neutro' | 'marca' | 'sol';

/** Etiqueta con icono + texto. El color refuerza, no sustituye. */
export function Badge({ tono = 'neutro', icono, children }: { tono?: TonoBadge; icono?: NombreIcono; children: ReactNode }) {
  return (
    <span className={`badge badge-${tono}`}>
      {icono && <Icon nombre={icono} size={14} strokeWidth={2.6} />}
      {children}
    </span>
  );
}
