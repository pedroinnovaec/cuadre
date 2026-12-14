import type { Alerta, Estado } from '../core';
import { Badge } from './Badge';
import { ETIQUETA_ESTADO, ICONO_ESTADO } from '../lib/estado';


export function Insignia({ estado }: { estado: Estado }) {
  return <Badge tono={estado} icono={ICONO_ESTADO[estado]}>{ETIQUETA_ESTADO[estado]}</Badge>;
}

export function AlertaCard({ alerta }: { alerta: Alerta }) {
  return (
    <div className={`alerta estado-${alerta.estado}`} role="status">
      <Insignia estado={alerta.estado} />
      <strong>{alerta.titulo}</strong>
      <p>{alerta.accion}</p>
    </div>
  );
}
