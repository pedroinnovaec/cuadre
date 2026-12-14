import type { ElementType, ReactNode } from 'react';

type Tono = 'normal' | 'marca' | 'sol' | 'bien' | 'atencion' | 'peligro';

interface Props {
  as?: ElementType;
  tono?: Tono;
  className?: string;
  children: ReactNode;
  [k: string]: unknown;
}

/** Tarjeta base de Cuadre. `tono` colorea el borde superior (nunca es el único indicador de estado). */
export function Card({ as: Tag = 'section', tono = 'normal', className = '', children, ...rest }: Props) {
  return (
    <Tag className={`card card-${tono} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
