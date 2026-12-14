import { Link } from 'react-router-dom';
import type { Nivel } from '../content/ecuador/tipos';
import { textoVisual } from '../content/ecuador/visual';
import { rangoCorto } from '../visual/rangos';
import type { RutaId } from '../ruta/rutas';
import type { EstadoNivel } from '../ruta/progreso';
import { Icon } from './Icon';
import { InsigniaNivel, NivelIcono } from './NivelIcono';

interface Props {
  ruta: RutaId;
  nivel: Nivel;
  estado: EstadoNivel;
  actual?: boolean;
  aqui?: boolean;
  ultimo?: boolean;
}

const ESTADO_TEXTO: Record<EstadoNivel, string> = { completado: 'hecho', en_curso: 'en curso', bloqueado: 'por empezar' };

/** Nodo del camino: ícono grande, nombre de hasta 3 palabras y un sello de estado. Toda la tarjeta es un enlace. */
export function LevelNode({ ruta, nivel, estado, actual, aqui, ultimo }: Props) {
  const v = textoVisual(ruta, nivel.numero);
  const rango = rangoCorto(ruta, nivel.numero);
  const etiqueta = `Nivel ${nivel.numero}: ${v.titulo}, ${ESTADO_TEXTO[estado]}${aqui ? ', aquí estás tú' : ''}`;
  return (
    <li className={`nodo nv-${ruta}-${nivel.numero} nodo-${estado}${actual ? ' nodo-actual' : ''}${ultimo ? ' nodo-ultimo' : ''}`}>
      <InsigniaNivel ruta={ruta} numero={nivel.numero} hecho={estado === 'completado'} />
      <Link to={`/ruta/${ruta}/${nivel.id}`} className="card nodo-card nodo-link" aria-label={etiqueta}>
        <span className="nodo-ico-grande"><NivelIcono ruta={ruta} nivel={nivel.numero} size={34} /></span>
        <span className="nodo-texto">
          <span className="nodo-nombre">{v.nodo}</span>
          {rango && <span className="nodo-rango"><Icon nombre={ruta === 'dependencia' ? 'sueldo' : 'negocio'} size={16} /> {rango}</span>}
        </span>
        <span className="nodo-estado">
          {estado === 'completado' && <span className="sello-ico hecho"><Icon nombre="check" size={18} strokeWidth={3} /></span>}
          {estado === 'en_curso' && <span className="sello-ico curso"><Icon nombre="curso" size={16} /></span>}
          {estado === 'bloqueado' && <span className="sello-ico"><Icon nombre="flecha" size={16} strokeWidth={3} /></span>}
          {aqui && <span className="chip-aqui"><Icon nombre="bandera" size={12} strokeWidth={3} /> Tú</span>}
        </span>
      </Link>
    </li>
  );
}
