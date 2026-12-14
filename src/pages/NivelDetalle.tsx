import { useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useToast } from '../hooks/useToast';
import { Acordeon, type ItemAcordeon } from '../components/Acordeon';
import { Badge } from '../components/Badge';
import { Card } from '../components/Card';
import { Icon } from '../components/Icon';
import { InsigniaNivel } from '../components/NivelIcono';
import { CampoNumero } from '../components/CampoNumero';
import { Pagina } from '../components/Pagina';
import { ParametrosTabla } from '../components/ParametrosTabla';
import { SimuladorRegimen } from '../components/SimuladorRegimen';
import { RUTAS_VISUALES, textoVisual } from '../content/ecuador/visual';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useRuta } from '../hooks/useRuta';
import { gastoMensualTotal, useSueldo, useVentas } from '../hooks/useSueldo';
import { DiagramaNivel } from '../visual/DiagramaNivel';
import { TiraNivel } from '../visual/TiraNivel';
import { CREDITO_INFO, herramientaPorRuta, SUELDO_INFO } from '../lib/herramientas';
import { avisoDesbloqueo, estadoNivel, puedeCompletar } from '../ruta/progreso';
import { buscarNivel, esRutaId, nivelesDe, type RutaId } from '../ruta/rutas';

const ESTADO_CONTENIDO: Record<string, { texto: string; icono: 'reloj' | 'libro' | 'check' }> = {
  plantilla: { texto: 'En preparación', icono: 'reloj' },
  borrador: { texto: 'Borrador listo', icono: 'libro' },
  revisado: { texto: 'Revisado', icono: 'check' },
};

function Vista({ ruta, id }: { ruta: RutaId; id: string }) {
  const niveles = nivelesDe(ruta);
  const { progreso, entregable, completar, reabrir, iniciar } = useRuta(ruta);
  const i = niveles.findIndex((n) => n.id === id);
  const nivel = niveles[i];
  const estado = estadoNivel(niveles, progreso, i);
  const aviso = avisoDesbloqueo(niveles, progreso, i);
  const hecho = estado === 'completado';
  const sig = niveles[i + 1];
  const ant = niveles[i - 1];
  const reto = nivel.reto;
  const casilla = `entregable-${nivel.id}`;
  const cont = ESTADO_CONTENIDO[nivel.estado];
  const herramientas = [...nivel.calculadoras];
  if (ruta === 'dependencia' && !herramientas.includes(SUELDO_INFO.ruta)) herramientas.unshift(SUELDO_INFO.ruta);
  const titulo = nivel.titulo + (nivel.ejemploActuarial ? ` (${nivel.ejemploActuarial.nombre})` : '');
  const v = textoVisual(ruta, nivel.numero);
  const { datos, setDatos } = useSueldo();
  const [ventas, setVentas] = useVentas();
  const [gastosMes, setGastosMes] = useState(() => gastoMensualTotal(datos.gastos));
  const [papeles, setPapeles] = useLocalStorage<Record<string, boolean>>('cuadre.papeles', {}, (x) => (x && typeof x === 'object' ? { ruc: !!(x as Record<string, unknown>).ruc, patente: !!(x as Record<string, unknown>).patente } : null));
  const ir = useNavigate();
  const avisar = useToast();
  const toque = useRef<{ x: number; y: number; ok: boolean } | null>(null);
  const [prueba, setPrueba] = useState(false);
  const [profundo, setProfundo] = useState(false);
  const probable = !(ruta === 'empresa' && nivel.numero === 0);
  const herramientaPrueba = ruta === 'dependencia' ? SUELDO_INFO : herramientaPorRuta(nivel.calculadoras[0] ?? '');

  const items: ItemAcordeon[] = [];
  if (ruta === 'empresa' && nivel.numero === 4) {
    items.push({ id: 'regimen', titulo: '¿En qué régimen caes?', resumen: 'Con tus ventas mensuales', icono: 'tributario', contenido: <SimuladorRegimen /> });
  }
  items.push(
    {
      id: 'lecciones', titulo: 'Lecciones', resumen: `${nivel.lecciones.length} en este nivel`, icono: 'libro',
      contenido: nivel.lecciones.length === 0 ? (
        <p className="ayuda">Aún no hay lecciones aquí. Prueba las herramientas del nivel.</p>
      ) : (
        <ul className="lista-lecciones">
          {nivel.lecciones.map((l, k) => (
            <li key={l.id}>
              <Link to={`/aprende/${l.id}`} className="leccion-item">
                <span className="num" aria-hidden="true">{k + 1}</span>
                <span><strong>{l.titulo}</strong><br /><span className="ayuda">{l.minutos} min de lectura</span></span>
                <Icon nombre="flecha" size={18} />
              </Link>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: 'herramientas', titulo: 'Herramientas', resumen: 'Calculadoras para practicar', icono: 'calculadoras',
      contenido: (
        <ul className="lista-lecciones">
          {herramientas.map((r) => {
            const c = herramientaPorRuta(r);
            if (!c) return null;
            return (
              <li key={r}>
                <Link to={c.ruta} className="leccion-item">
                  <span className="num num-icono" aria-hidden="true"><Icon nombre={c.icono} size={18} /></span>
                  <span><strong>{c.nombre}</strong><br /><span className="ayuda">{c.descripcion}</span></span>
                  <Icon nombre="flecha" size={18} />
                </Link>
              </li>
            );
          })}
          {nivel.calculadoraNueva && (
            <li className="leccion-item pronto">
              <span className="num num-icono" aria-hidden="true"><Icon nombre="reloj" size={18} /></span>
              <span><strong>{nivel.calculadoraNueva}</strong><br /><Badge tono="sol" icono="reloj">Próximamente</Badge></span>
            </li>
          )}
          {herramientas.length === 0 && !nivel.calculadoraNueva && <li className="ayuda">Este nivel se trabaja con lecciones y reto.</li>}
        </ul>
      ),
    },
  );
  if (nivel.matematica.length > 0 || nivel.ecuador.length > 0) {
    items.push({
      id: 'ver', titulo: 'Lo que vas a ver', resumen: 'La mate y la norma', icono: 'estrella',
      contenido: (
        <>
          {nivel.matematica.length > 0 && <><h3>La mate</h3><ul className="lista-puntos">{nivel.matematica.map((t) => <li key={t}>{t}</li>)}</ul></>}
          {nivel.ecuador.length > 0 && <><h3>En Ecuador</h3><ul className="lista-puntos">{nivel.ecuador.map((t) => <li key={t}>{t}</li>)}</ul></>}
        </>
      ),
    });
  }
  if (nivel.ejemploActuarial) {
    const a = nivel.ejemploActuarial;
    items.push({
      id: 'actuarial', titulo: `Ejemplo (${a.nombre})`, resumen: 'Un caso con números', icono: 'roi',
      contenido: (<><p>{a.ejemplo}</p><p className="formula"><code>{a.formula}</code></p><p className="nota">Cifras ilustrativas, no son datos oficiales.</p></>),
    });
  }
  items.push({
    id: 'parametros', titulo: 'Cifras de la norma', resumen: nivel.parametros.length === 0 ? 'Sin cifras por ahora' : `${nivel.parametros.length} con fuente y sello`, icono: 'tributario',
    contenido: nivel.parametros.length === 0 ? <p className="ayuda">Este nivel aún no tiene cifras normativas.</p> : <ParametrosTabla parametros={nivel.parametros} />,
  });
  items.push({
    id: 'reto', titulo: `Reto: ${reto.titulo}`, resumen: 'Pasos y pregunta para pensar', icono: 'bandera',
    contenido: (
      <>
        <ol className="pasos-leccion">{reto.instrucciones.map((t) => <li key={t}>{t}</li>)}</ol>
        <div className="tutor">
          <p className="etiqueta">Pregunta para pensar</p>
          <p><strong>{reto.preguntaTutor}</strong></p>
          <p className="ayuda">Respóndela con tus palabras. Si puedes explicarlo, lo entendiste.</p>
        </div>
        {reto.criterios.length > 0 && (
          <details>
            <summary>¿Cómo sé que aprobé este nivel?</summary>
            <ul className="lista-puntos">{reto.criterios.map((t) => <li key={t}>{t}</li>)}</ul>
          </details>
        )}
      </>
    ),
  });

  const profundidad = (
    <div className="profundizar" id="profundizar">
      <h2>{`Nivel ${nivel.numero} de ${niveles.length - 1}: ${titulo}`}</h2>
      <Card tono="sol" className="pregunta">
        <p className="etiqueta">La pregunta del emprendedor</p>
        <p className="pregunta-texto">«{nivel.pregunta}»</p>
        {cont && <Badge tono="neutro" icono={cont.icono}>{cont.texto}</Badge>}
      </Card>
      {aviso && (
        <div className="alerta estado-atencion" role="status">
          <Badge tono="atencion" icono="alerta">Con calma</Badge>
          <p>{aviso}</p>
          <button type="button" className="btn secundario" onClick={() => iniciar(nivel.id)}>Empezar este nivel igual</button>
        </div>
      )}
      <Acordeon items={items} inicial={null} prefijo={`nivel-${nivel.id}`} />
      <Card tono="marca" aria-labelledby="ent-t" className="reto">
        <h2 id="ent-t">Tu entregable</h2>
        <label className="check check-entregable" htmlFor={casilla}>
          <input id={casilla} type="checkbox" checked={!!progreso.entregables[nivel.id]} onChange={(e) => { entregable(nivel.id, e.target.checked); if (e.target.checked) avisar('Entregable marcado. ¡Bien!'); }} />
          <span>{reto.entregable}</span>
        </label>
        <div className="acciones">
          {hecho ? (
            <button type="button" className="btn secundario" onClick={() => reabrir(nivel.id)}>Reabrir nivel</button>
          ) : (
            <button type="button" className="btn" disabled={!puedeCompletar(progreso, nivel.id)} onClick={() => { completar(nivel.id); avisar(`¡Nivel ${nivel.numero} hecho!`); }}>Marcar nivel como hecho</button>
          )}
        </div>
        {!hecho && !puedeCompletar(progreso, nivel.id) && <p className="ayuda">Marca tu entregable para completar el nivel.</p>}
        {hecho && sig && <p className="ayuda"><Icon nombre="check" size={14} /> ¡Muy bien! Sigue con <Link to={`/ruta/${ruta}/${sig.id}`}>el nivel {sig.numero}: {sig.titulo}</Link>.</p>}
        {hecho && !sig && <p className="ayuda"><Icon nombre="check" size={14} /> ¡Terminaste esta ruta!</p>}
      </Card>
    </div>
  );

  const datosDiag = {
    sueldo: datos.sueldo, ventas, cargas: datos.cargas, gastosMes, papeles, alternarPapel: (id: string) => setPapeles({ ...papeles, [id]: !papeles[id] }),
  };
  const panelPrueba = probable && prueba && (
    <div className="panel-prueba" id="prueba">
      {ruta === 'dependencia' ? (
        <>
          <CampoNumero etiqueta="Tu sueldo al mes" valor={datos.sueldo} onCambio={(n) => setDatos({ ...datos, sueldo: n })} ejemplo="Ej: 510" />
          {nivel.numero === 2 && (
            <>
              <div className="cargas-ctl" role="group" aria-label="Cargas familiares">
                <button type="button" className="btn secundario" aria-label="Una carga menos" onClick={() => setDatos({ ...datos, cargas: Math.max(0, datos.cargas - 1) })}>−</button>
                <output aria-live="polite">{datos.cargas}</output>
                <button type="button" className="btn secundario" aria-label="Una carga más" onClick={() => setDatos({ ...datos, cargas: Math.min(5, datos.cargas + 1) })}>+</button>
              </div>
              <CampoNumero etiqueta="Tus gastos al mes" valor={gastosMes} onCambio={setGastosMes} ejemplo="Ej: 150" />
            </>
          )}
        </>
      ) : (
        <CampoNumero etiqueta="Tus ventas al mes" valor={ventas} onCambio={setVentas} ejemplo="Ej: 1500" />
      )}
      {herramientaPrueba && (
        <p className="lista-enlaces"><Link to={herramientaPrueba.ruta} className="btn secundario"><Icon nombre={herramientaPrueba.icono} size={18} /> {herramientaPrueba.nombre} <Icon nombre="flecha" size={16} /></Link></p>
      )}
    </div>
  );

  return (
    <div
      className={`nivel-visual nv-${ruta}-${nivel.numero} ruta-${ruta}`}
      onTouchStart={(e) => {
        const t = e.touches[0];
        toque.current = { x: t.clientX, y: t.clientY, ok: e.touches.length === 1 && !(e.target as HTMLElement).closest('input, select, textarea, button[role="switch"], .meses-campos, details') };
      }}
      onTouchEnd={(e) => {
        const ini = toque.current;
        toque.current = null;
        if (!ini?.ok) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - ini.x, dy = t.clientY - ini.y;
        // Deslizar a la izquierda: nivel siguiente; a la derecha: anterior. Solo gestos claramente horizontales.
        if (Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * 0.5) return;
        const destino = dx < 0 ? sig : ant;
        if (destino) ir(`/ruta/${ruta}/${destino.id}`);
      }}
    >
      <header className="nivel-hero">
        <Link to="/ruta" className="volver-ico" aria-label="Volver a tu ruta"><Icon nombre="atras" size={22} /></Link>
        <InsigniaNivel ruta={ruta} numero={nivel.numero} tam={44} />
        <h1>{v.titulo}</h1>
        {hecho && <span className="chip-hecho"><Icon nombre="check" size={14} strokeWidth={3} /> Hecho</span>}
        <p className="frase">{v.frase}</p>
      </header>

      {probable && (
        <button type="button" className="btn btn-nivel" aria-expanded={prueba} aria-controls="prueba" onClick={() => setPrueba(!prueba)}>
          <Icon nombre={ruta === 'dependencia' ? 'sueldo' : 'negocio'} size={22} /> {RUTAS_VISUALES[ruta].boton}
        </button>
      )}
      {panelPrueba}
      {ruta === 'empresa' && nivel.numero === 5 && (
        <Link to={CREDITO_INFO.ruta} className="btn btn-nivel btn-nivel-sec"><Icon nombre={CREDITO_INFO.icono} size={22} /> {CREDITO_INFO.nombre}</Link>
      )}

      <TiraNivel ruta={ruta} numero={nivel.numero} datos={datosDiag} dibujo={<DiagramaNivel ruta={ruta} numero={nivel.numero} d={datosDiag} />} />

      <button type="button" className="btn btn-nivel btn-nivel-sec" aria-expanded={profundo} aria-controls="profundizar" onClick={() => setProfundo(!profundo)}>
        <Icon nombre={profundo ? 'mas' : 'libro'} size={22} /> Profundizar
      </button>

      {profundo && profundidad}

      <nav className="nav-iconos" aria-label="Entre niveles">
        {ant ? <Link className="btn secundario" to={`/ruta/${ruta}/${ant.id}`} aria-label={`Nivel ${ant.numero}: ${textoVisual(ruta, ant.numero).titulo}`}><Icon nombre="atras" size={18} /> {ant.numero}</Link> : <span className="espacio" />}
        {sig && <Link className="btn secundario" to={`/ruta/${ruta}/${sig.id}`} aria-label={`Nivel ${sig.numero}: ${textoVisual(ruta, sig.numero).titulo}`}>{sig.numero} <Icon nombre="flecha" size={18} /></Link>}
      </nav>
    </div>
  );
}

export default function NivelDetalle() {
  const { ruta, id } = useParams();
  const hallado = buscarNivel(id, esRutaId(ruta) ? ruta : undefined);
  if (!hallado) {
    return (
      <Pagina titulo="No encontramos ese nivel" volver={{ a: '/ruta', texto: 'Tu ruta' }}>
        <Card><p>Revisa el enlace o vuelve a la ruta para elegir un nivel.</p></Card>
      </Pagina>
    );
  }
  return <Vista key={`${hallado.ruta}/${id}`} ruta={hallado.ruta} id={hallado.nivel.id} />;
}
