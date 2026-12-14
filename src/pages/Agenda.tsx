/** Pantalla Agenda ('Próximas fechas'): fechas para evitar multas, línea de tiempo, RIMPE 3 años y recordatorios propios. */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Acordeon, type ItemAcordeon } from '../components/Acordeon';
import { EstadoVacio } from '../components/EstadoVacio';
import { Icon } from '../components/Icon';
import { Pagina } from '../components/Pagina';
import { aIcs, proximasFechas, type FechaAgenda, type PerfilAgenda, type Recordatorio } from '../core/agenda';
import { usePerfilUsuario } from '../hooks/usePerfilUsuario';
import { useTranquilidad } from '../hooks/useTranquilidad';
import { useToast } from '../hooks/useToast';
import { fmtFecha } from '../lib/format';
import '../agenda/agenda.css';
import { agruparPorUrgencia, claveAviso, ETIQUETA_URGENCIA, fechaGrande, fechasParaAvisar, hoyIso, indiceRecordatorio, META_TIPO, textoAviso, textoFaltan, validarRecordatorio, vistaRimpe } from '../agenda/agendaVista';
import { ICONO_TIPO, ICONO_URGENCIA } from '../agenda/iconos';
import { LineaTiempo } from '../agenda/LineaTiempo';
import { PanelRimpe } from '../agenda/Rimpe';

const CLAVE_AVISOS = 'cuadre.avisos';
const CLAVE_AVISADAS = 'cuadre.avisadas';

function Urgencia({ f }: { f: FechaAgenda }) {
  // «Con tiempo» se ve solo como check; el texto queda para lectores de pantalla (menos palabras, mismo significado).
  return <span className={`ag-urg ag-urg-${f.urgencia}`}><Icon nombre={ICONO_URGENCIA[f.urgencia]} size={14} strokeWidth={2.8} />{f.urgencia === 'ok' ? <span className="sr-solo">{ETIQUETA_URGENCIA.ok}</span> : ETIQUETA_URGENCIA[f.urgencia]}</span>;
}

function Tarjeta({ f, primera, hecha, onHecho }: { f: FechaAgenda; primera?: boolean; hecha: boolean; onHecho: () => void }) {
  const g = fechaGrande(f.fecha);
  return (
    <li className={`ag-tarjeta ag-${f.urgencia}${primera ? ' ag-primera' : ''}`}>
      <div className="ag-fecha" aria-label={fmtFecha(f.fecha)}>
        <span className="ag-fecha-dia">{g.dia}</span>
        <span className="ag-fecha-mes">{g.mes}</span>
        <span className="ag-fecha-anio">{g.anio}</span>
      </div>
      <div className="ag-cuerpo">
        <span className="ag-tipo"><Icon nombre={ICONO_TIPO[f.tipo]} size={18} /><span className="sr-solo">{META_TIPO[f.tipo].etiqueta}</span></span>
        <p className="ag-titulo">{f.titulo}</p>
        <div className="ag-pie"><span className="ag-faltan">{textoFaltan(f.diasRestantes)}</span><Urgencia f={f} /></div>
        {hecha
          ? <span className="ag-hecho"><Icon nombre="check" size={16} strokeWidth={3} />Hecho</span>
          : primera
            ? <button type="button" className="btn secundario ag-mini ag-ya" onClick={onHecho} aria-label={`Ya lo hice: ${f.titulo}`}><Icon nombre="check" size={16} strokeWidth={3} />Ya lo hice</button>
            : <button type="button" className="btn secundario ag-mini ag-ya ag-ya-ico" onClick={onHecho} aria-label={`Ya lo hice: ${f.titulo}`} title="Ya lo hice"><Icon nombre="check" size={20} strokeWidth={3} /></button>}
      </div>
    </li>
  );
}

function SelloMini({ ok }: { ok: boolean }) {
  return ok
    ? <span className="ag-sello ok"><Icon nombre="check" size={12} strokeWidth={3} />verificado</span>
    : <span className="ag-sello">por confirmar</span>;
}

function descargarIcs(fechas: FechaAgenda[]) {
  const blob = new Blob([aIcs(fechas)], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'cuadre-agenda.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const leer = (k: string): string[] => { try { const x = JSON.parse(localStorage.getItem(k) ?? '[]'); return Array.isArray(x) ? x.filter((s) => typeof s === 'string') : []; } catch { return []; } };
const soportaAvisos = () => typeof Notification !== 'undefined';

/** Con la app abierta, avisa las fechas pronto/urgente una vez al día. Sin servidor no hay avisos con la app cerrada. */
function useAvisos(fechas: FechaAgenda[], hoy: string) {
  const [activo, setActivo] = useState(() => leer(CLAVE_AVISOS)[0] === 'si');
  const [denegado, setDenegado] = useState(() => soportaAvisos() && Notification.permission === 'denied');
  const notificar = useCallback(() => {
    if (!soportaAvisos() || Notification.permission !== 'granted') return;
    const previas = leer(CLAVE_AVISADAS).filter((c) => c.endsWith(`@${hoy}`));
    const nuevas = fechasParaAvisar(fechas, previas, hoy);
    for (const f of nuevas) {
      try { new Notification('Cuadre', { body: textoAviso(f), tag: claveAviso(f, hoy) }); } catch { /* no disponible */ }
    }
    try { localStorage.setItem(CLAVE_AVISADAS, JSON.stringify([...previas, ...nuevas.map((f) => claveAviso(f, hoy))])); } catch { /* nada */ }
  }, [fechas, hoy]);
  useEffect(() => { if (activo) notificar(); }, [activo, notificar]);
  const activar = async () => {
    if (!soportaAvisos()) { setDenegado(true); return; }
    let p = Notification.permission;
    if (p === 'default') { try { p = await Notification.requestPermission(); } catch { p = 'denied'; } }
    if (p === 'granted') {
      setActivo(true); setDenegado(false);
      try { localStorage.setItem(CLAVE_AVISOS, JSON.stringify(['si'])); } catch { /* nada */ }
    } else setDenegado(true);
  };
  return { activo, denegado, activar };
}

function FormRecordatorio({ hoy, onGuardar }: { hoy: string; onGuardar: (r: Recordatorio) => void }) {
  const [titulo, setTitulo] = useState('');
  const [fecha, setFecha] = useState('');
  const [tipo, setTipo] = useState<NonNullable<Recordatorio['tipo']>>('documento');
  const [error, setError] = useState<string | null>(null);
  const tipos: { id: NonNullable<Recordatorio['tipo']>; texto: string; icono: 'libro' | 'negocio' | 'reloj' }[] = [
    { id: 'documento', texto: 'Documento', icono: 'libro' }, { id: 'patente', texto: 'Patente', icono: 'negocio' }, { id: 'personalizada', texto: 'Otro', icono: 'reloj' },
  ];
  return (
    <form className="ag-form" onSubmit={(e) => {
      e.preventDefault();
      const err = validarRecordatorio(titulo, fecha, hoy);
      setError(err);
      if (err) return;
      onGuardar({ titulo: titulo.trim().slice(0, 80), fecha, tipo });
      setTitulo(''); setFecha('');
    }}>
      <fieldset>
        <legend className="ayuda">¿De qué es?</legend>
        <div className="ag-tipos">
          {tipos.map((t) => (
            <label key={t.id}><input type="radio" name="tipo-rec" checked={tipo === t.id} onChange={() => setTipo(t.id)} /><Icon nombre={t.icono} size={16} />{t.texto}</label>
          ))}
        </div>
      </fieldset>
      <div className="campo"><label htmlFor="rec-t">Nombre</label><input id="rec-t" type="text" maxLength={80} value={titulo} onChange={(e) => setTitulo(e.target.value)} placeholder="Ej: pagar patente" /></div>
      <div className="campo"><label htmlFor="rec-f">Fecha</label><input id="rec-f" type="date" min={hoy} value={fecha} onChange={(e) => setFecha(e.target.value)} /></div>
      {error && <p className="ag-error" role="alert"><Icon nombre="alerta" size={16} /> {error}</p>}
      <button type="submit" className="btn"><Icon nombre="mas" size={18} /> Guardar</button>
    </form>
  );
}

export default function Agenda() {
  const up = usePerfilUsuario();
  const { perfil, cambiar } = up;
  const [ejemplo, setEjemplo] = useState(false);
  const [hoyD] = useState(() => new Date());
  const hoy = hoyIso(hoyD);

  const sinPerfil = !ejemplo && !perfil.configurado;

  const datos: PerfilAgenda = useMemo(() => ({
    rutaTipo: perfil.entorno, novenoDigito: perfil.novenoDigito, regimen: perfil.regimen,
    inicioRimpeEmprendedor: perfil.inicioRimpeEmprendedor, fechaPatente: perfil.fechaPatente, recordatoriosPropios: perfil.recordatoriosPropios,
  }), [perfil]);
  const fechas = useMemo(() => proximasFechas(hoyD, datos), [hoyD, datos]);
  const rimpe = useMemo(() => vistaRimpe(hoyD, perfil.inicioRimpeEmprendedor), [hoyD, perfil.inicioRimpeEmprendedor]);
  const avisos = useAvisos(fechas, hoy);
  const { cumplir, estaCumplida } = useTranquilidad();
  const avisar = useToast();
  const marcar = (f: FechaAgenda) => { cumplir(f.id, f.fecha); avisar('¡Bien! Tu tranquilidad sube.'); };

  const mostrarRimpe = perfil.entorno === 'empresa' && (perfil.regimen === 'RIMPE Emprendedor' || rimpe !== null);
  const grupos = agruparPorUrgencia(fechas);
  // Con el panel RIMPE a la vista, su fecha no se repite como tarjeta.
  const principales = fechas.filter((f) => !(mostrarRimpe && rimpe && f.tipo === 'rimpe-3-anios')).slice(0, mostrarRimpe ? 2 : 3);

  if (sinPerfil) {
    return (
      <Pagina titulo="Próximas fechas">
        <EstadoVacio titulo="Cuéntanos tu noveno dígito" icono="calendario">
          Con él calculamos tus fechas de declaración.
        </EstadoVacio>
        <div className="ag-acciones">
          <Link to="/perfil" className="btn"><Icon nombre="familia" size={18} /> Ir a mi perfil</Link>
          <button type="button" className="btn secundario" onClick={() => setEjemplo(true)}>Ver un ejemplo</button>
        </div>
      </Pagina>
    );
  }

  const quitar = (i: number) => cambiar({ recordatoriosPropios: perfil.recordatoriosPropios.filter((_, k) => k !== i) });
  const fila = (f: FechaAgenda) => {
    const idx = indiceRecordatorio(f.id);
    return (
      <div className="ag-fila" key={f.id}>
        <Icon nombre={ICONO_TIPO[f.tipo]} size={20} />
        <span className="ag-fila-texto">{f.titulo}<small>{fmtFecha(f.fecha)} · {textoFaltan(f.diasRestantes)}</small></span>
        {estaCumplida(f.id, f.fecha)
          ? <span className="ag-hecho"><Icon nombre="check" size={16} strokeWidth={3} />Hecho</span>
          : <button type="button" className="btn secundario ag-mini" onClick={() => marcar(f)} aria-label={`Ya lo hice: ${f.titulo}`}><Icon nombre="check" size={16} strokeWidth={3} />Ya lo hice</button>}
        {idx !== null && <button type="button" className="btn secundario ag-mini" onClick={() => quitar(idx)} aria-label={`Quitar ${f.titulo}`}><Icon nombre="peligro" size={16} /> Quitar</button>}
      </div>
    );
  };

  const items: ItemAcordeon[] = [
    { id: 'nuevo', titulo: 'Recordatorio', icono: 'mas', contenido: <FormRecordatorio hoy={hoy} onGuardar={(r) => cambiar({ recordatoriosPropios: [...perfil.recordatoriosPropios, r] })} /> },
    {
      id: 'todas', titulo: 'Mis fechas', icono: 'calendario',
      contenido: fechas.length === 0 ? <p className="ayuda">No hay fechas.</p> : (
        <>
          {(['urgente', 'pronto', 'ok'] as const).filter((u) => grupos[u].length > 0).map((u) => (
            <div key={u}><p className="ag-grupo"><span className={`ag-urg ag-urg-${u}`}><Icon nombre={ICONO_URGENCIA[u]} size={14} strokeWidth={2.8} />{ETIQUETA_URGENCIA[u]}</span></p>{grupos[u].map(fila)}</div>
          ))}
        </>
      ),
    },
    {
      id: 'profundizar', titulo: 'Profundizar', icono: 'libro',
      contenido: (
        <ul className="ag-det">
          {fechas.map((f) => (
            <li key={f.id}>
              <strong>{f.titulo}</strong> <SelloMini ok={f.verificado} />
              <p>{f.nota}</p>
              <p className="ayuda">Fuente: {f.fuente}</p>
              <p className="ayuda">Avisar desde: {fmtFecha(f.avisoDesde)}</p>
            </li>
          ))}
          {rimpe && <li><strong>RIMPE de 3 años</strong> <SelloMini ok={false} /><p>Empezó el {fmtFecha(rimpe.inicio)} y termina el {fmtFecha(rimpe.fin)}. Confírmalo en el SRI.</p></li>}
          <li><p>Los avisos del navegador solo salen con la app abierta; el calendario sí avisa con la app cerrada.</p></li>
          <li><p className="ayuda">Si una fecha cae en fin de semana o feriado, pasa al siguiente día hábil. Cuadre no calcula multas.</p></li>
        </ul>
      ),
    },
  ];

  return (
    <Pagina titulo="Próximas fechas">
      {principales.length === 0
        ? <EstadoVacio titulo="Sin fechas cerca" icono="calendario">Añade un recordatorio abajo.</EstadoVacio>
        : <ol className="ag-lista" aria-label="Próximas fechas">{principales.map((f, i) => <Tarjeta key={f.id} f={f} primera={i === 0} hecha={estaCumplida(f.id, f.fecha)} onHecho={() => marcar(f)} />)}</ol>}
      <LineaTiempo fechas={fechas} />
      {mostrarRimpe && <PanelRimpe v={rimpe} />}
      <div className="ag-acciones">
        <button type="button" className="btn" onClick={() => descargarIcs(fechas)} aria-label="Añadir a mi calendario" disabled={fechas.length === 0}><Icon nombre="calendario" size={18} /> Calendario</button>
        <button type="button" className="btn secundario" onClick={avisos.activar} aria-pressed={avisos.activo}>
          <Icon nombre={avisos.activo ? 'check' : 'reloj'} size={18} /> {avisos.activo ? 'Avisos activos' : 'Avisarme'}
        </button>
      </div>
      {(avisos.denegado || avisos.activo) && <p className="ag-nota"><Icon nombre="info" size={16} />{avisos.denegado ? 'Sin permiso: usa el calendario.' : 'Solo con la app abierta.'}</p>}
      <Acordeon items={items} prefijo="ag" />
    </Pagina>
  );
}
