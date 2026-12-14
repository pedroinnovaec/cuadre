import { Icon, type NombreIcono } from './Icon';

/** Estado vacío amable: explica qué falta y cómo seguir. */
export function EstadoVacio({ titulo, children, icono = 'info' }: { titulo: string; children: React.ReactNode; icono?: NombreIcono }) {
  return (
    <div className="vacio">
      <span className="vacio-icono"><Icon nombre={icono} size={26} /></span>
      <h2>{titulo}</h2>
      <p>{children}</p>
    </div>
  );
}
