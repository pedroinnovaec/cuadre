import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { CampoNumero } from '../components/CampoNumero';
import { Metrica } from '../components/Metrica';
import { Pagina } from '../components/Pagina';
import { PARAMETROS_2026 } from '../core/dependencia';
import { elegibilidadIess, REQUISITOS_APORTES, type Elegibilidad } from '../core/decisiones';
import { BENEFICIOS, FUENTE_APORTES } from '../content/ecuador/aportes';
import { useSueldo } from '../hooks/useSueldo';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { fmtMoneda } from '../lib/format';
import { numeroSeguro } from '../lib/storage';

interface Aportes { total: number; consecutivos: number }

function Semaforo({ nombre, e, req }: { nombre: string; e: Elegibilidad; req: { total: number; consecutivas: number } }) {
  return (
    <li className={`aporte-req ${e.ok ? 'ok' : 'falta'}`}>
      <span className="aporte-req-ico"><Icon nombre={e.ok ? 'check' : 'reloj'} size={22} strokeWidth={3} /></span>
      <span>
        <strong>{nombre}</strong>
        <span className="ayuda">{e.ok ? '¡Ya cumples los aportes!' : `Te faltan ${Math.max(e.faltanTotal, e.faltanConsecutivas)} aportes.`} Piden {req.total}, {req.consecutivas} seguidos.</span>
      </span>
    </li>
  );
}

export default function AportesPagina() {
  const { datos } = useSueldo();
  const [ap, setAp] = useLocalStorage<Aportes>('cuadre.aportes', { total: 0, consecutivos: 0 }, (x) =>
    typeof x === 'object' && x !== null ? { total: Math.trunc(numeroSeguro((x as Aportes).total)), consecutivos: Math.trunc(numeroSeguro((x as Aportes).consecutivos)) } : null);
  const [abierto, setAbierto] = useState<string | null>(null);
  const P = PARAMETROS_2026;
  const personal = datos.sueldo * P.aportePersonal.valor;
  const patronal = datos.sueldo * P.aportePatronal.valor;
  const e = elegibilidadIess(ap.total, Math.min(ap.consecutivos, ap.total));
  return (
    <Pagina titulo="Tus aportes al IESS" intro="Lo que pagas hoy, lo que recibes después.">
      <div className="dos-col"><div className="col-a">
        <section className="card" aria-label="Cuánto aportas">
          <p className="etiqueta"><Icon nombre="sueldo" size={16} /> Cada mes</p>
          {datos.sueldo > 0 ? (
            <div className="rejilla">
              <Metrica etiqueta="Tú aportas" valor={fmtMoneda(personal)} nota="9,45 % de tu sueldo" />
              <Metrica etiqueta="Tu empleador aporta" valor={fmtMoneda(patronal)} nota="11,15 % extra, no sale de ti" />
              <Metrica etiqueta="Total que llega al IESS" valor={fmtMoneda(personal + patronal)} destacada />
            </div>
          ) : (
            <p className="ayuda">Escribe tu sueldo en <Link to="/sueldo">Mi sueldo</Link> para ver tus cifras.</p>
          )}
        </section>
        <section className="card" aria-label="Tus aportes y préstamos">
          <h2>¿Calificas a un préstamo?</h2>
          <CampoNumero etiqueta="Aportes que llevas" valor={ap.total} onCambio={(n) => setAp({ ...ap, total: Math.trunc(n) })} prefijo="" sufijo="meses" paso="1" ayuda="Míralos en iess.gob.ec." />
          <CampoNumero etiqueta="Seguidos (últimos meses)" valor={ap.consecutivos} onCambio={(n) => setAp({ ...ap, consecutivos: Math.trunc(n) })} prefijo="" sufijo="meses" paso="1" />
          <ul className="aporte-reqs">
            <Semaforo nombre="Quirografario" e={e.quirografario} req={REQUISITOS_APORTES.quirografario} />
            <Semaforo nombre="Hipotecario" e={e.hipotecario} req={REQUISITOS_APORTES.hipotecario} />
          </ul>
          <p className="ayuda">Los mínimos son de prensa y por confirmar en biess.fin.ec.</p>
          <Link to="/credito" className="btn secundario"><Icon nombre="comision" size={18} /> Simular crédito</Link>
        </section>
      </div><div className="col-b">
        <section aria-label="Beneficios">
          <h2>Qué te da tu aporte</h2>
          <ul className="beneficios">
            {BENEFICIOS.map((b) => {
              const open = abierto === b.id;
              return (
                <li key={b.id} className={`beneficio${open ? ' abierto' : ''}`}>
                  <button type="button" aria-expanded={open} onClick={() => setAbierto(open ? null : b.id)}>
                    <span className="beneficio-ico"><Icon nombre={b.icono} size={24} /></span>
                    <span><strong>{b.titulo}</strong><span className="ayuda">{b.frase}</span></span>
                    <Icon nombre="abajo" size={18} className="mapa-chevron" />
                  </button>
                  {open && <div className="beneficio-detalle"><p>{b.detalle}</p>{b.ruta && <Link to={b.ruta} className="btn secundario">Abrir</Link>}</div>}
                </li>
              );
            })}
          </ul>
          <p className="ayuda">Fuente: {FUENTE_APORTES}.</p>
        </section>
      </div></div>
    </Pagina>
  );
}
