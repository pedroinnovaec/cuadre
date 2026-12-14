import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Acordeon, type ItemAcordeon } from '../components/Acordeon';
import { CampoNumero } from '../components/CampoNumero';
import { Cuadri } from '../components/Cuadri';
import { DosIngresos } from '../components/DosIngresos';
import { Icon, type NombreIcono } from '../components/Icon';
import { InsigniaNivel } from '../components/NivelIcono';
import { Pagina } from '../components/Pagina';
import { Sello } from '../components/Sello';
import { NIVELES_DEPENDENCIA } from '../content/ecuador';
import { PARAMETROS_2026, diaVencimiento, type ResultadoDependencia } from '../core';
import { CATEGORIAS_GASTO, SBU_POR_ANIO, gastoMensualTotal, useSueldo, type DatosSueldo } from '../hooks/useSueldo';
import { consejoSueldo } from '../lib/cuadri';
import { fmtMoneda, fmtTasa } from '../lib/format';
import { rangoNivel, sueldoParaBase } from '../ruta/rutas';

const P = PARAMETROS_2026;
const tituloNivel = (n: number) => NIVELES_DEPENDENCIA.find((x) => x.numero === n)?.titulo ?? `Nivel ${n}`;

function MapaRelaciones({ d, r }: { d: DatosSueldo; r: ResultadoDependencia }) {
  const [abierta, setAbierta] = useState<string | null>(null);
  const tarjetas: { id: string; titulo: string; valor: string; texto: string; icono: NombreIcono }[] = [
    { id: 'iess', titulo: 'Aporte IESS', icono: 'tributario', valor: fmtMoneda(r.aporteMensual), texto: `Cada mes se descuenta el ${fmtTasa(P.aportePersonal.valor)} de tu sueldo.` },
    { id: 'base', titulo: 'Base imponible', icono: 'equilibrio', valor: fmtMoneda(r.baseImponible), texto: `Tu sueldo del año menos el aporte. El límite exento es ${fmtMoneda(P.fraccionBasica.valor, true)}.` },
    { id: 'decimos', titulo: 'Décimos', icono: 'estrella', valor: `${fmtMoneda(r.decimoTercero, true)} y ${fmtMoneda(r.decimoCuarto, true)}`, texto: 'Décimo tercero y décimo cuarto del año. En este cálculo simplificado no suman a tu base.' },
    { id: 'cargas', titulo: 'Cargas y gastos', icono: 'familia', valor: fmtMoneda(r.topeGastos, true), texto: `Tope de gastos deducibles con ${d.cargas} ${d.cargas === 1 ? 'carga' : 'cargas'}. Usas ${fmtMoneda(r.gastosUsados, true)}.` },
    { id: 'impuesto', titulo: 'Impuesto', icono: 'bandera', valor: fmtMoneda(r.impuestoNeto), texto: `Causado ${fmtMoneda(r.impuestoCausado)} menos rebaja ${fmtMoneda(r.rebaja)}.` },
  ];
  return (
    <ol className="mapa" aria-label="Cómo se relacionan tus números">
      {tarjetas.map((t, i) => {
        const open = abierta === t.id;
        return (
          <li key={t.id} className="mapa-item">
            <div className={`mapa-tarjeta${open ? ' abierta' : ''}`}>
              <button type="button" className="mapa-boton" aria-expanded={open} aria-controls={`mapa-${t.id}`} onClick={() => setAbierta(open ? null : t.id)}>
                <span className="mapa-num" aria-hidden="true">{i + 1}</span>
                <span className="mapa-ico" aria-hidden="true"><Icon nombre={t.icono} size={20} /></span>
                <span className="mapa-texto"><strong>{t.titulo}</strong><span className="mapa-valor">{t.valor}</span></span>
                <Icon nombre="abajo" size={20} className="mapa-chevron" />
              </button>
              <div className="mapa-detalle" id={`mapa-${t.id}`} role="region" aria-label={t.titulo} inert={!open}>
                <div><p>{t.texto}</p></div>
              </div>
            </div>
            {i < tarjetas.length - 1 && <span className="mapa-flecha" aria-hidden="true"><Icon nombre="abajo" size={18} /></span>}
          </li>
        );
      })}
    </ol>
  );
}

export default function Sueldo() {
  const { datos: d, setDatos, resultado: r } = useSueldo();
  const hay = d.sueldo > 0;
  const bajoBase = r.tramo === 0;
  const gastosMes = gastoMensualTotal(d.gastos);
  const sig = P.tabla[r.tramo]?.hasta;
  const sueldoSig = sig !== undefined && Number.isFinite(sig) ? sueldoParaBase(sig) : null;
  const declaras = r.baseImponible > P.fraccionBasica.valor;
  const dia = diaVencimiento(d.noveno);
  const set = (parcial: Partial<DatosSueldo>) => setDatos({ ...d, ...parcial });

  const items: ItemAcordeon[] = [
    { id: 'mapa', titulo: 'Cómo se relacionan tus números', resumen: '5 piezas, de tu sueldo al impuesto', icono: 'ruta', contenido: <MapaRelaciones d={d} r={r} /> },
    {
      id: 'deducciones', titulo: 'Deducciones por gastos y cargas', resumen: `Proyección de gastos: ${fmtMoneda(gastosMes * 12, true)} al año`, icono: 'familia',
      contenido: (
        <>
          <p className="ayuda">Gastos personales al mes, en USD. Con ellos calculamos tu rebaja del {fmtTasa(P.rebajaPct.valor)} <Sello verificado={P.rebajaPct.verificado} fuente={P.rebajaPct.fuente} detalle /></p>
          <div className="rejilla rejilla-gastos">
            {CATEGORIAS_GASTO.map((c) => (
              <CampoNumero key={c.id} etiqueta={c.nombre} valor={d.gastos[c.id]} onCambio={(n) => set({ gastos: { ...d.gastos, [c.id]: n } })} ejemplo="Ej: 120" />
            ))}
          </div>
          <div className="resumen-ded" role="status">
            <p><strong>Tu tope anual: {fmtMoneda(r.topeGastos, true)}</strong> · usas {fmtMoneda(r.gastosUsados, true)} · te quedan {fmtMoneda(r.margenTope, true)}.</p>
            <p>Rebaja de este año: <strong>{fmtMoneda(r.rebaja)}</strong>. Impuesto después de la rebaja: <strong>{fmtMoneda(r.impuestoNeto)}</strong>.</p>
          </div>
          <div className="tabla-envoltura">
            <table className="tabla tabla-topes">
              <caption>Topes por cargas familiares</caption>
              <thead><tr><th scope="col">Cargas</th><th scope="col">Canastas</th><th scope="col">Tope al año</th><th scope="col">Rebaja máx.</th></tr></thead>
              <tbody>
                {P.canastasPorCargas.map((can, i) => {
                  const tope = can * P.canasta.valor;
                  const tu = i === d.cargas;
                  return (
                    <tr key={i} className={tu ? 'tu-fila' : undefined}>
                      <th scope="row">{i === 5 ? '5 o más' : i}{tu && <span className="tu-marca"> ◀ tú</span>}</th>
                      <td>{can}</td><td>{fmtMoneda(tope, true)}</td><td>{fmtMoneda(tope * P.rebajaPct.valor, true)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="ayuda">Canasta básica de referencia: {fmtMoneda(P.canasta.valor)} <Sello verificado={P.canasta.verificado} fuente={P.canasta.fuente} detalle /></p>
        </>
      ),
    },
    {
      id: 'calendario', titulo: 'Cuándo declarar', resumen: `Tu día de referencia: el ${dia}`, icono: 'calendario',
      contenido: (
        <>
          <div className="campo">
            <label htmlFor="noveno">Noveno dígito de tu RUC o cédula</label>
            <select id="noveno" value={d.noveno} onChange={(e) => set({ noveno: Number(e.target.value) })}>
              {Array.from({ length: 10 }, (_, i) => <option key={i} value={i}>{i}</option>)}
            </select>
          </div>
          <p className="fecha-grande"><Icon nombre="calendario" size={22} /> Día {dia} del mes que te toque <Sello verificado={false} fuente="Patrón general del SRI; confirma en su calendario" detalle /></p>
          <h3>¿Quién declara?</h3>
          <ul className="lista-puntos">
            <li>Si tu base supera {fmtMoneda(P.fraccionBasica.valor, true)}: {hay ? (declaras ? <strong>sí, tú declaras.</strong> : <strong>en tu caso, no por este motivo.</strong>) : 'escribe tu sueldo para saberlo.'}</li>
            <li>Si quieres usar la rebaja por gastos personales.</li>
            <li>Si tienes otros ingresos además del sueldo.</li>
          </ul>
          <p className="ayuda">Lista orientativa. Confírmala en el SRI.</p>
          <details>
            <summary>Ver los 10 días por dígito</summary>
            <table className="tabla tabla-dias">
              <caption className="solo-lector">Día por noveno dígito</caption>
              <thead><tr><th scope="col">Dígito</th><th scope="col">Día</th></tr></thead>
              <tbody>
                {Array.from({ length: 10 }, (_, i) => (
                  <tr key={i} className={i === d.noveno ? 'tu-fila' : undefined}>
                    <th scope="row">{i}{i === d.noveno && <span className="tu-marca"> ◀ tú</span>}</th><td>{diaVencimiento(i)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        </>
      ),
    },
    {
      id: 'cifras', titulo: 'Cifras que usamos', resumen: 'Con su sello y su fuente', icono: 'info',
      contenido: (
        <ul className="lista-cifras">
          {[
            ['Fracción básica', fmtMoneda(P.fraccionBasica.valor, true), P.fraccionBasica],
            ['Aporte personal IESS', fmtTasa(P.aportePersonal.valor), P.aportePersonal],
            ['Sueldo básico (SBU)', fmtMoneda(SBU_POR_ANIO[d.sbu], true), P.sbu],
            ['Canasta básica', fmtMoneda(P.canasta.valor), P.canasta],
            ['Rebaja por gastos', fmtTasa(P.rebajaPct.valor), P.rebajaPct],
          ].map(([n, v, p]) => {
            const par = p as typeof P.sbu;
            return <li key={n as string}><strong>{n as string}: {v as string}</strong> <Sello verificado={par.verificado} fuente={par.fuente} detalle /><br /><span className="ayuda">{par.fuente}</span></li>;
          })}
        </ul>
      ),
    },
  ];

  return (
    <Pagina titulo="Mi sueldo e impuesto" intro="Escribe tu sueldo y mira cómo se mueven tus números." volver={{ a: '/ruta', texto: 'Tu ruta' }}>
      <div className="dos-col"><div className="col-a">
      <section className="card" aria-label="Tus datos">
        <CampoNumero etiqueta="Sueldo mensual" valor={d.sueldo} onCambio={(n) => set({ sueldo: n })} ejemplo="Ej: 510" />
        <div className="lado-a-lado">
          <div className="campo">
            <label htmlFor="sbu">Sueldo básico (SBU)</label>
            <select id="sbu" value={d.sbu} onChange={(e) => set({ sbu: Number(e.target.value) === 2027 ? 2027 : 2026 })}>
              <option value={2026}>2026: {fmtMoneda(SBU_POR_ANIO[2026], true)}</option>
              <option value={2027}>2027: {fmtMoneda(SBU_POR_ANIO[2027], true)}</option>
            </select>
          </div>
          <div className="campo">
            <label htmlFor="cargas">Cargas familiares</label>
            <select id="cargas" value={d.cargas} onChange={(e) => set({ cargas: Number(e.target.value) })}>
              {[0, 1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n === 5 ? '5 o más' : n}</option>)}
            </select>
          </div>
        </div>
      </section>

      <section className={`card resultado-sueldo nv-dependencia-${hay ? r.nivel : 0}`} aria-live="polite" aria-label="Tu resultado">
        {hay ? (
          <>
            <div className="resultado-cab">
              <InsigniaNivel ruta="dependencia" numero={r.nivel} tam={44} />
              <div><p className="etiqueta">Tu nivel</p><p className="valor-grande">Nivel {r.nivel}</p></div>
            </div>
            <p>
              {bajoBase
                ? <>Estás en «{tituloNivel(r.nivel)}». Aún no pagas impuesto a la renta. <strong>Te faltan {fmtMoneda(r.faltaParaBase)}</strong> de base imponible para empezar.</>
                : <>Estás en «{tituloNivel(r.nivel)}». Tu base imponible supera el límite. Impuesto causado {fmtMoneda(r.impuestoCausado)}; con tu rebaja, <strong>{fmtMoneda(r.impuestoNeto)}</strong>.</>}
            </p>
          </>
        ) : (
          <p>Escribe tu sueldo mensual y te mostramos en qué nivel estás.</p>
        )}
      </section>
      <p className="nota-simple" role="note"><Icon nombre="info" size={16} /> <span><strong>Cálculo simplificado:</strong> sueldo × 12 menos aporte IESS. No incluye utilidades ni décimos en la base. Los otros ingresos van abajo.</span></p>

      <Cuadri frase={consejoSueldo({ sueldo: d.sueldo, gastosAnuales: gastosMes * 12, tope: r.topeGastos, declara: declaras })} />

      <DosIngresos />

      </div><div className="col-b">
      <section className="card" aria-labelledby="esc-t">
        <h2 id="esc-t">Los 8 niveles y tus límites</h2>
        <ol className="escalera" aria-label="Niveles de dependencia">
          {Array.from({ length: 8 }, (_, n) => (
            <li key={n} className={`nv-dependencia-${n}${hay && r.nivel === n ? ' aqui' : ''}`} aria-current={hay && r.nivel === n ? 'step' : undefined}>
              <InsigniaNivel ruta="dependencia" numero={n} tam={34} />
              <span className="escalera-rango">{rangoNivel('dependencia', n)}{hay && r.nivel === n && <strong className="escalera-tu"> ◀ tú</strong>}</span>
            </li>
          ))}
        </ol>
        {hay && sueldoSig !== null && <p className="ayuda">Siguiente límite: con un sueldo de {fmtMoneda(sueldoSig)} cambias de tramo.</p>}
      </section>

      <Acordeon items={items} inicial="mapa" prefijo="sueldo" />
      <p><Link to="/ruta" className="btn secundario"><Icon nombre="atras" size={16} /> Volver a tu ruta</Link></p>
      </div></div>
    </Pagina>
  );
}
