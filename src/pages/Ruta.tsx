import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { LevelNode } from '../components/LevelNode';
import { Tabs } from '../components/Tabs';
import { RUTAS_VISUALES } from '../content/ecuador/visual';
import { useEntorno } from '../hooks/useEntorno';
import { TarjetaFinDeMes, Tranquilidad } from '../components/ResumenRuta';
import { useRuta } from '../hooks/useRuta';
import { useSueldo } from '../hooks/useSueldo';
import { fmtMoneda } from '../lib/format';
import { estados, nivelActual, progresoGlobal } from '../ruta/progreso';
import { INFO_RUTAS, RUTA_IDS, nivelAqui, nivelesDe, type RutaId } from '../ruta/rutas';
import { PictogramaRuta } from '../visual/Diagramas';

function Puntos({ hechos, total }: { hechos: number; total: number }) {
  return (
    <span className="puntos" role="img" aria-label={`${hechos} de ${total} niveles hechos`}>
      {Array.from({ length: total }, (_, i) => <i key={i} className={i < hechos ? 'on' : ''} />)}
    </span>
  );
}

function PanelRuta({ ruta }: { ruta: RutaId }) {
  const niveles = nivelesDe(ruta);
  const { progreso } = useRuta(ruta);
  const { datos, resultado } = useSueldo();
  const est = estados(niveles, progreso);
  const actual = nivelActual(niveles, progreso);
  const aqui = nivelAqui(ruta, datos.sueldo > 0 ? resultado : null);
  const info = INFO_RUTAS[ruta];
  return (
    <>
      <TarjetaFinDeMes entorno={ruta} />
      {ruta === 'dependencia' && (
        <Link to="/sueldo" className="card sueldo-cta compacto" aria-label={datos.sueldo > 0 ? `Tu sueldo de ${fmtMoneda(datos.sueldo)}: nivel ${resultado.nivel}` : 'Probar con tu sueldo'}>
          <span className="sueldo-cta-icono"><Icon nombre="sueldo" size={22} /></span>
          <span>{datos.sueldo > 0 ? <strong>{fmtMoneda(datos.sueldo)}</strong> : <strong>Mi sueldo</strong>}</span>
          <Icon nombre="flecha" size={18} />
        </Link>
      )}
      <ol className={`camino camino-${ruta}`} aria-label={`Niveles: ${info.nombre}`}>
        {niveles.map((n, i) => (
          <Fragment key={n.id}>
            {ruta === 'dependencia' && n.numero === 4 && (
              <li className="hito" aria-label="Hito: aquí empieza el impuesto">
                <span className="hito-icono"><Icon nombre="bandera" size={18} /></span>
                <strong>Impuesto</strong>
              </li>
            )}
            <LevelNode ruta={ruta} nivel={n} estado={est[i]} actual={actual?.id === n.id} aqui={aqui === n.numero} ultimo={i === niveles.length - 1} />
          </Fragment>
        ))}
      </ol>
      <Tranquilidad entorno={ruta} />
    </>
  );
}

export default function Ruta() {
  const { guardado: activa, elegir: setActiva } = useEntorno();
  const rutaDep = useRuta('dependencia');
  const rutaEmp = useRuta('empresa');
  const global = (r: RutaId) => progresoGlobal(nivelesDe(r), (r === 'dependencia' ? rutaDep : rutaEmp).progreso);
  return (
    <>
      <section className="hero" aria-labelledby="hero-t">
        <p className="kicker">Cuadre · Tu ruta</p>
        <h1 id="hero-t">Tus números, <span className="clave">claros</span>.</h1>
        <p>Elige tu camino.</p>
      </section>
      <Tabs
        etiqueta="Elige tu ruta"
        pestanas={RUTA_IDS.map((id) => ({
          id,
          etiqueta: RUTAS_VISUALES[id].nombre,
          nombreAccesible: `${INFO_RUTAS[id].nombre}, ${global(id).completados} de ${global(id).total} niveles hechos`,
          icono: <PictogramaRuta ruta={id} />,
          detalle: <Puntos hechos={global(id).completados} total={global(id).total} />,
        }))}
        activa={activa}
        onCambio={(id) => setActiva(id as RutaId)}
        panel={(id) => <PanelRuta ruta={id as RutaId} />}
        prefijo="ruta"
      />
    </>
  );
}
