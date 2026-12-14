import { useState, type ReactNode } from 'react';
import { Icon, type NombreIcono } from './Icon';

export interface ItemAcordeon { id: string; titulo: string; resumen?: string; icono?: NombreIcono; contenido: ReactNode }

/** Un solo bloque abierto a la vez: menos texto en pantalla. */
export function Acordeon({ items, inicial = null, prefijo = 'ac' }: { items: ItemAcordeon[]; inicial?: string | null; prefijo?: string }) {
  const [abierto, setAbierto] = useState<string | null>(inicial);
  return (
    <div className="acordeon">
      {items.map((it) => {
        const open = abierto === it.id;
        return (
          <section key={it.id} className={`card acordeon-item${open ? ' abierto' : ''}`}>
            <h2 className="acordeon-h">
              <button type="button" className="acordeon-boton" aria-expanded={open} aria-controls={`${prefijo}-${it.id}`} onClick={() => setAbierto(open ? null : it.id)}>
                {it.icono && <span className="acordeon-icono"><Icon nombre={it.icono} size={20} /></span>}
                <span className="acordeon-texto"><span className="acordeon-titulo">{it.titulo}</span>{it.resumen && <span className="ayuda">{it.resumen}</span>}</span>
                <Icon nombre={open ? 'mas' : 'abajo'} size={20} className="acordeon-marca" />
              </button>
            </h2>
            <div id={`${prefijo}-${it.id}`} role="region" aria-label={it.titulo} hidden={!open} className="acordeon-cuerpo">{open && it.contenido}</div>
          </section>
        );
      })}
    </div>
  );
}
