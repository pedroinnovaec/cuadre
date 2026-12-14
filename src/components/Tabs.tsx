import { useRef, type KeyboardEvent, type ReactNode } from 'react';

export interface Pestana { id: string; etiqueta: string; detalle?: ReactNode; /** Pictograma grande: vuelve la pestaña una tarjeta visual. */ icono?: ReactNode; nombreAccesible?: string }

interface Props {
  pestanas: Pestana[];
  activa: string;
  onCambio: (id: string) => void;
  etiqueta: string;
  panel: (id: string) => ReactNode;
  prefijo?: string;
}

/** Pestañas accesibles: flechas, Inicio/Fin, aria-controls y un panel por pestaña. */
export function Tabs({ pestanas, activa, onCambio, etiqueta, panel, prefijo = 'tab' }: Props) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const mover = (e: KeyboardEvent, i: number) => {
    let j = i;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % pestanas.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + pestanas.length) % pestanas.length;
    else if (e.key === 'Home') j = 0;
    else if (e.key === 'End') j = pestanas.length - 1;
    else return;
    e.preventDefault();
    onCambio(pestanas[j].id);
    refs.current[pestanas[j].id]?.focus();
  };
  return (
    <div className="tabs">
      <div role="tablist" aria-label={etiqueta} className="tabs-lista">
        {pestanas.map((p, i) => (
          <button
            key={p.id}
            ref={(el) => { refs.current[p.id] = el; }}
            type="button"
            role="tab"
            id={`${prefijo}-${p.id}`}
            aria-selected={activa === p.id}
            aria-controls={`${prefijo}-panel-${p.id}`}
            tabIndex={activa === p.id ? 0 : -1}
            aria-label={p.nombreAccesible}
            className={`tab ruta-${p.id}${p.icono ? ' tab-visual' : ''}`}
            onClick={() => onCambio(p.id)}
            onKeyDown={(e) => mover(e, i)}
          >
            {p.icono && <span className="tab-pic">{p.icono}</span>}
            <strong>{p.etiqueta}</strong>
            {p.detalle && (p.icono ? p.detalle : <span>{p.detalle}</span>)}
          </button>
        ))}
      </div>
      {pestanas.map((p) => (
        <div key={p.id} role="tabpanel" id={`${prefijo}-panel-${p.id}`} aria-labelledby={`${prefijo}-${p.id}`} hidden={activa !== p.id} tabIndex={0} className={`tabpanel ruta-${p.id}`}>
          {activa === p.id && panel(p.id)}
        </div>
      ))}
    </div>
  );
}
