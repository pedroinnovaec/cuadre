import type { ParametroNormativo } from '../content/ecuador/tipos';
import { fmtFecha } from '../lib/format';
import { valorParametro } from '../lib/parametros';
import { Sello } from './Sello';

/** Tabla de parámetros normativos: valor, fuente y fecha; lo pendiente lleva «por confirmar» junto a su valor. */
export function ParametrosTabla({ parametros }: { parametros: ParametroNormativo[] }) {
  return (
    <div className="tabla-envoltura">
      <table className="tabla-param">
        <caption className="solo-lector">Parámetros normativos del nivel</caption>
        <thead>
          <tr><th scope="col">Parámetro</th><th scope="col">Valor</th><th scope="col">Fuente</th><th scope="col">Fecha</th></tr>
        </thead>
        <tbody>
          {parametros.map((p) => (
            <tr key={p.id}>
              <th scope="row" data-label="Parámetro">
                {p.nombre}
              </th>
              <td data-label="Valor" className="valor-param">{valorParametro(p)} <Sello verificado={p.verificado} fuente={p.fuente} detalle /></td>
              <td data-label="Fuente">{p.fuente || '—'}</td>
              <td data-label="Fecha">
                {p.vigenteDesde ? `Desde ${fmtFecha(p.vigenteDesde)}` : 'Sin fecha'}
                {p.revisarAntesDe && <><br /><span className="ayuda">Revisar antes de {fmtFecha(p.revisarAntesDe)}</span></>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
