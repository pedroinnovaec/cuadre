import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { proximasFechas } from '../core/agenda';
import { usePerfil } from '../hooks/usePerfil';
import { useSueldo } from '../hooks/useSueldo';
import { useTranquilidad } from '../hooks/useTranquilidad';
import { usePerfilUsuarioCompleto, type Entorno } from '../hooks/usePerfilUsuario';
import { finDeMesDependencia, finDeMesEmpresa } from '../lib/finDeMes';
import { fmtMoneda } from '../lib/format';
import { FECHAS_PARA_LLENAR } from '../lib/tranquilidad';
import { Icon } from './Icon';
import { useToast } from '../hooks/useToast';

/** «Tu fin de mes»: una cifra y un siguiente paso. */
export function TarjetaFinDeMes({ entorno }: { entorno: Entorno }) {
  const { datos, resultado } = useSueldo();
  const [perfil] = usePerfil();
  const f = entorno === 'dependencia' ? finDeMesDependencia(datos.sueldo, resultado) : finDeMesEmpresa(perfil);
  return (
    <section className="card fin-de-mes" aria-labelledby="fdm-t">
      <span className="fdm-ico" aria-hidden="true"><Icon nombre={entorno === 'dependencia' ? 'sueldo' : 'negocio'} size={26} /></span>
      <div className="fdm-cuerpo">
        <h2 id="fdm-t" className="etiqueta">Tu fin de mes</h2>
        <p className={`fdm-cifra${f.cifra !== null && f.cifra < 0 ? ' neg' : ''}`}>{f.cifra === null ? '—' : <>{f.cifra < 0 ? '▼ ' : ''}{fmtMoneda(f.cifra, true)}</>}</p>
        <p className="ayuda fdm-et">{f.etiqueta}</p>
      </div>
      <Link to={f.a} className="btn fdm-paso"><span>{f.paso}</span> <Icon nombre="flecha" size={18} strokeWidth={3} /></Link>
    </section>
  );
}

const PASOS = Array.from({ length: FECHAS_PARA_LLENAR }, (_, i) => i);

/** Medidor «Tranquilidad»: sube cuando marcas una fecha como cumplida. */
export function Tranquilidad({ entorno }: { entorno: Entorno }) {
  const { perfil } = usePerfilUsuarioCompleto();
  const { nivel, cumplir, estaCumplida } = useTranquilidad();
  const avisar = useToast();
  const [hoy] = useState(() => new Date());
  const proxima = useMemo(() => {
    const lista = proximasFechas(hoy, {
      rutaTipo: entorno, novenoDigito: perfil.novenoDigito, regimen: perfil.regimen,
      inicioRimpeEmprendedor: perfil.inicioRimpeEmprendedor, fechaPatente: perfil.fechaPatente, recordatoriosPropios: perfil.recordatoriosPropios,
    });
    return lista.find((f) => !estaCumplida(f.id, f.fecha)) ?? null;
  }, [hoy, entorno, perfil, estaCumplida]);
  return (
    <section className="card tranquilidad" aria-labelledby="tr-t">
      <div className="tr-cab">
        <span className="tr-ico" aria-hidden="true"><Icon nombre="hoja" size={24} /></span>
        <h2 id="tr-t">Tranquilidad</h2>
        <strong className="tr-etapa">{nivel.etapaTexto}</strong>
      </div>
      <div className="tr-medidor" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={nivel.porcentaje} aria-label={`Tranquilidad: ${nivel.cumplidas} de ${FECHAS_PARA_LLENAR} fechas cumplidas`}>
        {PASOS.map((i) => <span key={i} className={i < nivel.cumplidas ? 'on' : ''}>{i < nivel.cumplidas && <Icon nombre="check" size={14} strokeWidth={3.5} />}</span>)}
      </div>
      {proxima ? (
        <div className="tr-fecha">
          <p><strong>{proxima.titulo}</strong><br /><span className="ayuda">{proxima.diasRestantes === 0 ? 'Hoy' : proxima.diasRestantes === 1 ? 'Mañana' : `En ${proxima.diasRestantes} días`}</span></p>
          <button type="button" className="btn secundario" onClick={() => { cumplir(proxima.id, proxima.fecha); avisar('¡Bien! Tu tranquilidad sube.'); }}><Icon nombre="check" size={16} strokeWidth={3} /> Ya lo hice</button>
        </div>
      ) : (
        <p className="ayuda">No hay fechas cerca. <Link to="/perfil">Completa tu perfil</Link>.</p>
      )}
      <Link to="/agenda" className="tr-agenda"><Icon nombre="campana" size={18} /> Ver mis fechas <Icon nombre="flecha" size={16} /></Link>
    </section>
  );
}
