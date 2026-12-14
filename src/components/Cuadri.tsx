import { Icon } from './Icon';

/** Cuadri: consejo breve y contextual, por reglas (no es IA). La frase viene de src/lib/cuadri.ts. */
export function Cuadri({ frase }: { frase: string | null }) {
  if (!frase) return null;
  return (
    <aside className="cuadri" aria-label="Consejo de Cuadri">
      <span className="cuadri-ico" aria-hidden="true"><Icon nombre="chispa" size={20} /></span>
      <p><strong>Cuadri:</strong> {frase}</p>
    </aside>
  );
}
