import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { fmtFecha } from '../lib/format';
import type { VistaRimpe } from './agendaVista';

/** «Cuándo se rompe» el RIMPE de 3 años: barra de 36 meses, hoy y avisos a 6, 3 y 1 mes. */
export function PanelRimpe({ v }: { v: VistaRimpe | null }) {
  if (!v) {
    return (
      <section className="ag-rimpe" aria-labelledby="rimpe-t">
        <h2 id="rimpe-t"><Icon nombre="bandera" size={20} /> RIMPE: 3 años</h2>
        <p className="ayuda">¿Cuándo empezaste en RIMPE Emprendedor?</p>
        <Link className="btn secundario" to="/perfil">Poner la fecha</Link>
      </section>
    );
  }
  const grande = v.terminado ? 'Ya se cumplió' : v.mesesRestantes <= 1 ? `Faltan ${v.diasRestantes} días` : `Faltan ${v.mesesRestantes} meses`;
  return (
    <section className="ag-rimpe" aria-labelledby="rimpe-t">
      <h2 id="rimpe-t"><Icon nombre="bandera" size={20} /> Tu RIMPE: 3 años</h2>
      <p className="ag-rimpe-grande">{grande}</p>
      <div className="ag-barra" role="img" aria-label={`${Math.round(v.pct)} % de los 36 meses. Termina el ${fmtFecha(v.fin)}. Avisos a 6, 3 y 1 mes.`}>
        <div className="ag-barra-llena" style={{ width: `${v.pct}%` }} />
        {v.avisos.map((a) => (
          <span key={a.meses} className={`ag-aviso${a.pasado ? ' pasado' : ''}${a.meses === 3 ? ' fila2' : ''}`} style={{ left: `${a.pos}%` }}>
            <span>{a.pasado && <Icon nombre="check" size={12} strokeWidth={3} />}{a.meses}</span>
          </span>
        ))}
        <span className="ag-barra-meses" aria-hidden="true">meses</span>
        <span className="ag-barra-hoy" style={{ left: `${Math.min(97, Math.max(3, v.pct))}%` }}>Hoy</span>
      </div>
      <a className="btn secundario" href="https://www.sri.gob.ec" target="_blank" rel="noreferrer"><Icon nombre="check" size={18} /> Ver en el SRI</a>
    </section>
  );
}
