import { AVISO_EDUCATIVO } from '../core';
import { Icon } from './Icon';

/** Aviso único de la app: va una vez al pie de cada pantalla y se abre cuando lo necesitas. */
export function AvisoEducativo() {
  return (
    <aside className="aviso" aria-label="Aprende más">
      <details>
        <summary><Icon nombre="info" size={20} /> Aprende más y usa tu IA</summary>
        <p>{AVISO_EDUCATIVO}</p>
      </details>
    </aside>
  );
}
