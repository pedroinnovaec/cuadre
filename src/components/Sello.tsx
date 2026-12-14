import { Icon } from './Icon';

/**
 * Marca de verificación, discreta. La capa principal nunca la muestra.
 * Solo con `detalle` (zona «Profundizar»): lo verificado lleva un ✓ pequeño con su fuente;
 * lo pendiente, un punto y «por confirmar» pequeño, junto a la cifra afectada.
 */
export function Sello({ verificado, fuente, detalle = false }: { verificado: boolean; fuente?: string; detalle?: boolean }) {
  if (!detalle) return null;
  return verificado ? (
    <span className="sello sello-ok" title={fuente ? `Fuente: ${fuente}` : undefined}>
      <Icon nombre="check" size={12} strokeWidth={3} />
      <span className="solo-lector">verificado{fuente ? `, fuente: ${fuente}` : ''}</span>
    </span>
  ) : (
    <span className="sello sello-pendiente" title={fuente}>
      <i aria-hidden="true" /> por confirmar
    </span>
  );
}
