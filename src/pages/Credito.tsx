/** Pantalla Crédito ('Simula tu crédito'): Produbanco, Banco Pichincha y Cooperativa JEP. Simulación; no es oferta de ninguna entidad. */
import { useMemo, useState } from 'react';
import { Acordeon, type ItemAcordeon } from '../components/Acordeon';
import { Icon } from '../components/Icon';
import { Pagina } from '../components/Pagina';
import { AVISO_TASAS, ENTIDADES, VIGENCIA_TASAS } from '../content/ecuador/bancos';
import { useSueldo, useVentas } from '../hooks/useSueldo';
import { fmtMoneda } from '../lib/format';
import '../credito/credito.css';
import { CaraCuadri, InsigniaEntidad } from '../credito/Pictos';
import { Deslizador } from '../credito/Deslizador';
import {
  AVISO_TOPE_BCE, RANGO_MONTO, RANGO_PLAZO, barraCapitalInteres, consejoCuadri, filasAmortizacion, mensajeTasa, ofertaInicial, prepararOfertas,
  productoDe, semaforoCuota, textoDeTasa, textoPlazo, type FormOferta,
} from '../credito/creditoVista';

type Res = ReturnType<typeof prepararOfertas>[number];
type Sem = ReturnType<typeof semaforoCuota>;

/** Entidad: tres fichas con forma propia (el color no es lo único que las distingue). */
function Entidades({ forma, onCambio, etiqueta }: { forma: FormOferta; onCambio: (f: FormOferta) => void; etiqueta?: string }) {
  return (
    <div className="cr-entidades" role="group" aria-label={etiqueta ? `Entidad de la oferta ${etiqueta}` : 'Entidad'}>
      {ENTIDADES.map((e) => (
        <button key={e.id} type="button" className="cr-entidad" aria-pressed={e.id === forma.entidadId} onClick={() => onCambio({ ...ofertaInicial(ENTIDADES, e.id, forma.meses), gastos: forma.gastos })}>
          <InsigniaEntidad id={e.id} size={etiqueta ? 34 : 48} />
          {e.nombre}
        </button>
      ))}
    </div>
  );
}

/** Tasa con su advertencia pegada debajo. */
function CampoTasa({ forma, onCambio, sufijo }: { forma: FormOferta; onCambio: (f: FormOferta) => void; sufijo: string }) {
  const { producto } = productoDe(ENTIDADES, forma.entidadId, forma.productoId);
  const aviso = mensajeTasa(producto, forma.tasaTexto);
  return (
    <div className="campo">
      <label htmlFor={`tasa-${sufijo}`}>Tasa efectiva anual</label>
      <div className="campo-input">
        <input id={`tasa-${sufijo}`} type="text" inputMode="decimal" value={forma.tasaTexto} placeholder="Ej: 16,77" aria-describedby={aviso ? `tasa-av-${sufijo}` : undefined}
          onChange={(e) => onCambio({ ...forma, tasaTexto: e.target.value })} />
        <span className="afijo" aria-hidden="true">%</span>
      </div>
      {aviso && <p className="cr-aviso-tasa" id={`tasa-av-${sufijo}`}><Icon nombre="alerta" size={16} />{aviso}</p>}
    </div>
  );
}

/** Ajuste fino de una oferta: producto, tasa, plazo y costos de una vez. Vive dentro del acordeón «Ajustar». */
function Ajuste({ forma, onCambio, sufijo, titulo }: { forma: FormOferta; onCambio: (f: FormOferta) => void; sufijo: string; titulo?: string }) {
  const { entidad, producto } = productoDe(ENTIDADES, forma.entidadId, forma.productoId);
  const cambiarProducto = (id: string) => {
    const p = productoDe(ENTIDADES, entidad.id, id).producto;
    onCambio({ ...forma, productoId: p.id, tasaTexto: textoDeTasa(p.tasaEfectivaAnual.valor) });
  };
  return (
    <div className="cr-ajuste">
      {titulo && <p className="cr-etq"><span className="cr-ab" aria-hidden="true">{titulo}</span>Oferta {titulo}</p>}
      {entidad.productos.length > 1 && (
        <div className="campo">
          <label htmlFor={`prod-${sufijo}`}>Producto</label>
          <select id={`prod-${sufijo}`} className="cr-select" value={producto.id} onChange={(e) => cambiarProducto(e.target.value)}>
            {entidad.productos.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
          </select>
        </div>
      )}
      <CampoTasa forma={forma} onCambio={onCambio} sufijo={sufijo} />
      <Deslizador etiqueta="Plazo" valor={forma.meses} min={RANGO_PLAZO.min} max={RANGO_PLAZO.max} paso={RANGO_PLAZO.paso} sufijo="meses" nota={textoPlazo(forma.meses)}
        onCambio={(n) => onCambio({ ...forma, meses: Math.round(n) })} />
      <div className="campo">
        <label htmlFor={`gas-${sufijo}`}>Costos de una sola vez</label>
        <div className="campo-input"><span className="afijo" aria-hidden="true">$</span>
          <input id={`gas-${sufijo}`} type="number" inputMode="decimal" min={0} value={forma.gastos || ''} placeholder="0" onChange={(e) => onCambio({ ...forma, gastos: Math.max(0, Number(e.target.value) || 0) })} /></div>
        <p className="ayuda">Comisiones o seguros iniciales, si el banco los cobra.</p>
      </div>
    </div>
  );
}

function Tabla({ r }: { r: Res }) {
  const filas = useMemo(() => filasAmortizacion(r.oferta), [r.oferta]);
  return (
    <details className="cr-det">
      <summary><Icon nombre="calculadoras" size={18} /> Tabla de pagos: {r.nombre}</summary>
      <div className="cr-tabla">
        <table className="tabla">
          <caption className="sr-solo">Tabla de amortización de {r.nombre}</caption>
          <thead><tr><th scope="col">Mes</th><th scope="col">Capital</th><th scope="col">Interés</th><th scope="col">Saldo</th></tr></thead>
          <tbody>{filas.map((f) => <tr key={f.mes}><th scope="row">{f.mes}</th><td>{fmtMoneda(f.capital)}</td><td>{fmtMoneda(f.interes)}</td><td>{fmtMoneda(f.saldo)}</td></tr>)}</tbody>
        </table>
      </div>
    </details>
  );
}

function ChipSemaforo({ s, corto }: { s: Sem; corto?: boolean }) {
  return (
    <span className={`cr-semaforo ${s.tono}`}>
      <Icon nombre={s.icono} size={corto ? 18 : 22} strokeWidth={2.8} />
      <span>{s.texto}{s.porcentaje !== null && <> · {Math.round(s.porcentaje)} %{corto ? '' : ' del ingreso'}</>}</span>
    </span>
  );
}

/** La cuota queda fija arriba al desplazarte: el resultado nunca se pierde al mover los controles. */
function BarraCuota({ res, ingreso }: { res: Res[]; ingreso: number }) {
  const dos = res.length === 2;
  return (
    <section className={`cr-fija${dos ? ' dos' : ''}`} aria-label="Cuota mensual" aria-live="polite">
      {res.map((r) => (
        <div key={r.indice} className="cr-fija-uno">
          <small>{dos && <span className="cr-ab" aria-hidden="true">{r.indice === 0 ? 'A' : 'B'}</span>}Cuota mensual{dos && <span className="sr-solo"> de la oferta {r.indice === 0 ? 'A' : 'B'}</span>}</small>
          <span className="cr-cuota">{fmtMoneda(r.cuota)}</span>
          <ChipSemaforo s={semaforoCuota(r.cuota, ingreso)} corto={dos} />
        </div>
      ))}
    </section>
  );
}

function Cuadri({ s }: { s: Sem }) {
  return <div className="cr-cuadri"><CaraCuadri /><span><span className="sr-solo">Cuadri: </span>{consejoCuadri(s)}</span></div>;
}

function LineaTasa({ forma, tea }: { forma: FormOferta; tea: number }) {
  const { producto } = productoDe(ENTIDADES, forma.entidadId, forma.productoId);
  const tope = producto.tipoTasa === 'tope BCE';
  return (
    <p className="cr-tasa-linea"><Icon nombre={tope ? 'alerta' : 'info'} size={16} /><strong>{textoDeTasa(tea)} %</strong> <span>{tope ? AVISO_TOPE_BCE : producto.tasaEfectivaAnual.verificado ? 'Tasa de la entidad.' : 'Por confirmar.'}</span></p>
  );
}

function ResultadoUno({ r, forma, monto, ingreso }: { r: Res; forma: FormOferta; monto: number; ingreso: number }) {
  const b = barraCapitalInteres(monto, r.intereses, r.gastosIniciales);
  const s = semaforoCuota(r.cuota, ingreso);
  return (
    <section className="cr-resultado" aria-label="Resultado">
      <div className="cr-barra" role="img" aria-label={`Capital ${b.capital} %, intereses ${b.intereses} %`}>
        <div className="cr-barra-cap" style={{ width: `${b.capital}%` }} /><div className="cr-barra-int" style={{ width: `${b.intereses}%` }} />{b.gastos > 0 && <div className="cr-barra-gas" style={{ width: `${b.gastos}%` }} />}
      </div>
      <div className="cr-leyenda"><span><i className="cap" />Capital {fmtMoneda(monto, true)}</span><span><i className="int" />Intereses {fmtMoneda(r.intereses, true)}</span>{r.gastosIniciales > 0 && <span><i className="gas" />Gastos {fmtMoneda(r.gastosIniciales, true)}</span>}</div>
      <div className="cr-dato cr-total"><small>Costo total</small><strong>{fmtMoneda(r.costoTotal, true)}</strong></div>
      <LineaTasa forma={forma} tea={r.oferta.tasaEfectivaAnual} />
      <Cuadri s={s} />
    </section>
  );
}

function Comparacion({ res, formas }: { res: Res[]; formas: FormOferta[] }) {
  return (
    <section aria-label="Comparación">
      <div className="cr-par">
        {res.map((r) => (
          <div key={r.indice} className={`cr-oferta${r.esLaMasBarata ? ' mejor' : ''}`}>
            <h3><span className="cr-ab" aria-hidden="true">{r.indice === 0 ? 'A' : 'B'}</span><span className="sr-solo">Oferta {r.indice === 0 ? 'A' : 'B'}</span></h3>
            {r.esLaMasBarata && <span className="cr-mejor"><Icon nombre="estrella" size={14} strokeWidth={2.6} />La más barata</span>}
            <div className="cr-dato"><small>Costo total</small><strong>{fmtMoneda(r.costoTotal, true)}</strong></div>
            <LineaTasaCorta forma={formas[r.indice]} tea={r.oferta.tasaEfectivaAnual} />
          </div>
        ))}
      </div>
      {res.some((r) => productoDe(ENTIDADES, formas[r.indice].entidadId, formas[r.indice].productoId).producto.tipoTasa === 'tope BCE') && (
        <p className="cr-aviso-tasa"><Icon nombre="alerta" size={16} />{AVISO_TOPE_BCE}</p>
      )}
    </section>
  );
}

function LineaTasaCorta({ forma, tea }: { forma: FormOferta; tea: number }) {
  const { producto } = productoDe(ENTIDADES, forma.entidadId, forma.productoId);
  return <p className="cr-tasa-linea corta"><Icon nombre={producto.tipoTasa === 'tope BCE' ? 'alerta' : 'info'} size={14} /><strong>{textoDeTasa(tea)} %</strong></p>;
}

export default function Credito() {
  const { datos } = useSueldo();
  const [ventas] = useVentas();
  const [monto, setMonto] = useState(5000);
  const [formas, setFormas] = useState<FormOferta[]>(() => [ofertaInicial(ENTIDADES, 'produbanco')]);
  const [ingresoTxt, setIngresoTxt] = useState('');
  const ingresoPerfil = datos.sueldo > 0 ? datos.sueldo : ventas;
  const ingreso = Number(ingresoTxt) > 0 ? Number(ingresoTxt) : ingresoPerfil;

  const res = useMemo(() => prepararOfertas(ENTIDADES, formas, monto), [formas, monto]);
  const setForma = (i: number, f: FormOferta) => setFormas((p) => p.map((x, k) => (k === i ? f : x)));
  const comparar = formas.length > 1;
  const agregarB = () => setFormas((p) => [...p, ofertaInicial(ENTIDADES, ENTIDADES.find((e) => e.id !== p[0].entidadId)?.id ?? 'jep', p[0].meses)]);
  const sinTasa = formas.map((f, i) => ({ f, i })).filter(({ i }) => !res.some((r) => r.indice === i));
  const etq = (i: number) => (comparar ? (i === 0 ? 'A' : 'B') : undefined);

  const items: ItemAcordeon[] = [
    {
      id: 'ajustar', titulo: 'Ajustar', icono: 'ajustes',
      contenido: <>{formas.map((f, i) => <Ajuste key={i} forma={f} onCambio={(n) => setForma(i, n)} sufijo={`aj${i}`} titulo={etq(i)} />)}</>,
    },
    {
      id: 'fuentes', titulo: 'Profundizar', icono: 'libro',
      contenido: (
        <>
          {res.map((r) => (
            <div key={r.indice} className="cr-fila-total">
              <small>{comparar ? `Oferta ${r.indice === 0 ? 'A' : 'B'}: pagas en total` : 'Pagas en total'}</small><strong>{fmtMoneda(r.totalPagado, true)}</strong>
            </div>
          ))}
          {res.map((r) => <Tabla key={r.indice} r={r} />)}
          <ul className="cr-fuentes">
            {formas.map((f, i) => {
              const { entidad, producto } = productoDe(ENTIDADES, f.entidadId, f.productoId);
              const ok = producto.tasaEfectivaAnual.verificado;
              return (
                <li key={i}>
                  <strong>{entidad.nombre} · {producto.nombre}</strong>{' '}
                  {ok ? <span className="cr-sello ok"><Icon nombre="check" size={12} strokeWidth={3} />verificado</span> : <span className="cr-sello">por confirmar</span>}
                  <p>{producto.nota}</p>
                  <p className="ayuda">Fuente: {producto.fuente}. Vigencia: {producto.vigencia}.</p>
                </li>
              );
            })}
            <li><p>{AVISO_TASAS}</p><p className="ayuda">Tasas vigentes: {VIGENCIA_TASAS}. El semáforo usa una regla práctica de aprendizaje (cuota hasta 20 % del ingreso, cómoda; hasta 35 %, ajustada). No es norma ni política de ningún banco. Los consejos de Cuadri son reglas fijas, no inteligencia artificial.</p></li>
          </ul>
        </>
      ),
    },
  ];

  return (
    <Pagina titulo="Simula tu crédito">
      <div className="dos-col"><div className="col-a">
      {formas.map((f, i) => <Entidades key={i} forma={f} onCambio={(n) => setForma(i, n)} etiqueta={etq(i)} />)}
      {res.length > 0 && <BarraCuota res={res} ingreso={ingreso} />}
      {sinTasa.map(({ f, i }) => <CampoTasa key={i} forma={f} onCambio={(n) => setForma(i, n)} sufijo={`falta${i}`} />)}
      <Deslizador etiqueta="Monto" valor={monto} min={RANGO_MONTO.min} max={RANGO_MONTO.max} paso={RANGO_MONTO.paso} prefijo="$" onCambio={setMonto} />
      <div className="campo">
        <label htmlFor="cr-ing">Ingreso al mes</label>
        <div className="campo-input"><span className="afijo" aria-hidden="true">$</span>
          <input id="cr-ing" type="number" inputMode="decimal" min={0} value={ingresoTxt} placeholder={ingresoPerfil > 0 ? String(Math.round(ingresoPerfil)) : 'Ej: 800'} onChange={(e) => setIngresoTxt(e.target.value)} /></div>
      </div>

      </div><div className="col-b">
      {res.length === 2 ? <Comparacion res={res} formas={formas} /> : res.length === 1 && !comparar ? <ResultadoUno r={res[0]} forma={formas[0]} monto={monto} ingreso={ingreso} /> : null}

      <div className="cr-abre">
        {comparar
          ? <button type="button" className="btn secundario" onClick={() => setFormas((p) => p.slice(0, 1))} aria-label="Quitar la comparación"><Icon nombre="peligro" size={18} /> Quitar</button>
          : <button type="button" className="btn secundario" onClick={agregarB} aria-label="Comparar con otra oferta"><Icon nombre="equilibrio" size={18} /> Comparar</button>}
      </div>
      <Acordeon items={items} prefijo="cr" />
      </div></div>
    </Pagina>
  );
}
