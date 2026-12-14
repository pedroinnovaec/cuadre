import { Icon, type NombreIcono } from '../components/Icon';
import type { FechaAgenda } from '../core/agenda';
import { fmtFecha } from '../lib/format';
import { ICONO_TIPO } from './iconos';
import { escalaLineaTiempo, marcasEje } from './agendaVista';

/** Línea de tiempo horizontal de los próximos 90 días. */
export function LineaTiempo({ fechas }: { fechas: FechaAgenda[] }) {
  const puntos = escalaLineaTiempo(fechas);
  const porId = new Map(fechas.map((f) => [f.id, f]));
  return (
    <section className="ag-tl" aria-label="Próximos 90 días">
      <div className="ag-tl-pista">
        <div className="ag-tl-linea" />
        {marcasEje().map((m) => (
          <span key={m.dias} className={`ag-tl-marca${m.dias === 0 ? ' ag-tl-hoy' : ''}`} style={{ left: `${m.pos}%` }} aria-hidden="true">
            <span>{m.dias === 0 ? 'Hoy' : m.dias}</span>
          </span>
        ))}
        {puntos.map((p) => {
          const f = porId.get(p.id)!;
          const ic: NombreIcono = ICONO_TIPO[f.tipo];
          return (
            <span key={p.id} className={`ag-tl-punto ag-${p.urgencia} c${p.carril}`} style={{ left: `${p.pos}%` }} role="img" aria-label={`${f.titulo}, ${fmtFecha(f.fecha)}`}>
              <i><Icon nombre={ic} size={18} /></i>
              <b>{f.fecha.slice(8, 10)}/{f.fecha.slice(5, 7)}</b>
            </span>
          );
        })}
      </div>
      {puntos.length === 0 && <p className="ag-tl-vacio">Nada en 90 días.</p>}
    </section>
  );
}
