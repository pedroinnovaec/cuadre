import { useId } from 'react';
import { CamposMeses } from './CamposMeses';
import { MESES, MESES_LARGO } from '../lib/meses';
import { Cuadri } from './Cuadri';
import { Icon, type NombreIcono } from './Icon';
import { LineaProyeccion } from './LineaProyeccion';
import { useToast } from '../hooks/useToast';
import type { TipoVariable } from '../core';
import { mesesIngresados, useDosIngresos } from '../hooks/useDosIngresos';
import { useSueldo } from '../hooks/useSueldo';
import { consejoDosIngresos } from '../lib/cuadri';
import { fmtMoneda } from '../lib/format';
import { acumulado } from '../lib/proyeccion';

const TIPOS: { id: TipoVariable; titulo: string; frase: string; icono: NombreIcono }[] = [
  { id: 'comisiones', titulo: 'Comisiones', frase: 'Extra de tu empleador: aporta IESS.', icono: 'comision' },
  { id: 'independiente', titulo: 'Independiente', frase: 'Por tu cuenta: sin aporte IESS.', icono: 'maletin' },
];

const W = 320, H = 176, M = { t: 22, r: 8, b: 22, l: 8 };

/** 12 barras (sueldo fijo abajo, variable arriba), línea de promedio y marca del mes bajo. */
export function BarrasMeses({ fijo, meses, promedio }: { fijo: number; meses: number[]; promedio: number }) {
  const datos = meses.map((m) => fijo + m);
  const max = Math.max(1, ...datos, promedio);
  const bw = (W - M.l - M.r) / 12;
  const y = (v: number) => M.t + (1 - v / max) * (H - M.t - M.b);
  const llenos = mesesIngresados(meses).length;
  const idxBajo = llenos > 0 ? datos.slice(0, llenos).indexOf(Math.min(...datos.slice(0, llenos))) : -1;
  return (
    <figure className="grafico barras-meses">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Barras de tus 12 meses. Promedio ${fmtMoneda(promedio, true)} al mes.${idxBajo >= 0 ? ` Tu mes bajo es ${MESES_LARGO[idxBajo]}: ${fmtMoneda(datos[idxBajo], true)}.` : ''}`}>
        <line x1={M.l} y1={H - M.b} x2={W - M.r} y2={H - M.b} className="eje" />
        {datos.map((t, i) => {
          const x = M.l + i * bw + bw * 0.14;
          const w = bw * 0.72;
          const sin = i >= llenos;
          return (
            <g key={i} opacity={sin ? 0.45 : 1}>
              <rect x={x} y={y(fijo)} width={w} height={Math.max(0, H - M.b - y(fijo))} className="barra-fijo" />
              {meses[i] > 0 && <rect x={x} y={y(t)} width={w} height={Math.max(0, y(fijo) - y(t))} className="barra-variable" />}
              {i === idxBajo && <rect x={x - 2} y={y(t) - 2} width={w + 4} height={H - M.b - y(t) + 4} className="barra-bajo" />}
              <text x={x + w / 2} y={H - 8} textAnchor="middle" className="txt">{MESES[i][0]}</text>
            </g>
          );
        })}
        {idxBajo >= 0 && <text x={M.l + idxBajo * bw + bw / 2} y={y(datos[idxBajo]) - 6} textAnchor="middle" className="txt txt-peligro">▼ bajo</text>}
        <line x1={M.l} y1={y(promedio)} x2={W - M.r} y2={y(promedio)} className="linea-prom" />
      </svg>
      <figcaption>
        <span className="leyenda"><i className="sw sw-fijo" /> Sueldo fijo</span>
        <span className="leyenda"><i className="sw sw-variable" /> Ingreso extra</span>
        <span className="leyenda"><i className="sw sw-prom" /> Promedio {fmtMoneda(promedio, true)} (línea punteada)</span>
        <span className="leyenda">▼ Mes bajo</span>
      </figcaption>
    </figure>
  );
}

function razonCorta(variableAnual: number, tipo: TipoVariable, debe: boolean): string {
  if (tipo === 'independiente' && variableAnual > 0) return 'Tienes dos fuentes de ingreso.';
  return debe ? 'Tu base pasa el límite exento.' : 'Tu base queda bajo el límite.';
}

export function DosIngresos() {
  const { datos, setDatos, resultado: r } = useDosIngresos();
  const { datos: s } = useSueldo();
  const avisar = useToast();
  const id = useId();
  const set = (c: Partial<typeof datos>) => setDatos({ ...datos, ...c });
  const llenos = mesesIngresados(datos.meses);

  return (
    <section className="card dos-ingresos" aria-labelledby={`${id}-t`}>
      <div className="interruptor-fila">
        <span className="interruptor-pic" aria-hidden="true"><Icon nombre="comision" size={26} /></span>
        <h2 id={`${id}-t`}>Segundo ingreso</h2>
        <button type="button" role="switch" aria-checked={datos.activo} aria-labelledby={`${id}-t`} className={`interruptor${datos.activo ? ' on' : ''}`} onClick={() => { set({ activo: !datos.activo }); avisar(datos.activo ? 'Segundo ingreso apagado.' : 'Segundo ingreso encendido.', 'info'); }}>
          <span className="interruptor-bola" aria-hidden="true">{datos.activo && <Icon nombre="check" size={14} strokeWidth={3.5} />}</span>
          <span className="solo-lector">{datos.activo ? 'Encendido' : 'Apagado'}</span>
        </button>
      </div>
      {!datos.activo && <p className="ayuda">¿Ganas algo más, además del sueldo?</p>}

      {datos.activo && (
        <>
          <div className="opciones" role="radiogroup" aria-label="Tipo de segundo ingreso">
            {TIPOS.map((t) => (
              <label key={t.id} className={`opcion opcion-tipo${datos.tipo === t.id ? ' sel' : ''}`}>
                <input type="radio" name={`${id}-tipo`} checked={datos.tipo === t.id} onChange={() => set({ tipo: t.id })} />
                <Icon nombre={t.icono} size={28} />
                <span>{t.titulo}</span>
                <span className="ayuda">{t.frase}</span>
              </label>
            ))}
          </div>

          <CamposMeses leyenda="Cuánto ganas extra cada mes" aria="Ingreso extra" meses={datos.meses} onCambio={(m) => set({ meses: m })} />

          {s.sueldo <= 0 && <p className="ayuda">Escribe tu sueldo arriba para ver el resultado.</p>}
          {r && (
            <div className="dos-resultado" aria-live="polite">
              <BarrasMeses fijo={s.sueldo} meses={datos.meses} promedio={r.promedioTotalMensual} />
              <div className="metrica destacada">
                <span className="metrica-etiqueta">Ingreso total del año</span>
                <span className="metrica-valor">{fmtMoneda(r.ingresoAnual, true)}</span>
                {llenos.length < 12 && llenos.length > 0 && <span className="metrica-nota">Contamos hasta {MESES_LARGO[llenos.length - 1]}.</span>}
              </div>
              <div className={`declarar ${r.debeDeclarar ? 'estado-atencion' : 'estado-bien'}`} role="status">
                <Icon nombre={r.debeDeclarar ? 'alerta' : 'check'} size={26} strokeWidth={2.6} />
                <p><strong>{r.debeDeclarar ? 'Debes declarar' : 'No debes declarar por ahora'}</strong><br />{razonCorta(r.ingresoVariableAnual, datos.tipo, r.debeDeclarar)}</p>
              </div>
              <div className="rejilla">
                <div className="metrica"><span className="metrica-etiqueta">Impuesto causado</span><span className="metrica-valor">{fmtMoneda(r.impuestoCausado)}</span></div>
                <div className="metrica"><span className="metrica-etiqueta">Impuesto neto</span><span className="metrica-valor">{fmtMoneda(r.impuestoNeto)}</span><span className="metrica-nota">tras tu rebaja</span></div>
              </div>
              <div className="conservador">
                <p className="etiqueta"><Icon nombre="alerta" size={14} /> Escenario conservador</p>
                <p>Mes bajo × 12: ingreso <strong>{fmtMoneda(r.escenarioConservador.ingresoAnual, true)}</strong>, impuesto neto <strong>{fmtMoneda(r.escenarioConservador.impuestoNeto)}</strong>.</p>
              </div>
              <details>
                <summary>¿Por qué?</summary>
                <p className="ayuda">{r.razonDeclarar}</p>
              </details>
              <h3>Si sigues así</h3>
              <LineaProyeccion
                resumen={`Ingreso acumulado en 12 meses: ${fmtMoneda(r.ingresoAnual, true)} con tus meses; ${fmtMoneda(r.escenarioConservador.ingresoAnual, true)} si todos fueran como el bajo.`}
                series={[
                  { id: 'tus', nombre: 'Con tus meses', valores: acumulado(datos.meses.map((m) => s.sueldo + m)) },
                  { id: 'bajo', nombre: 'Todos como el mes bajo', valores: acumulado(Array(12).fill(r.mesBajo)), discontinua: true },
                ]}
              />
              <Cuadri frase={consejoDosIngresos({ variableAnual: r.ingresoVariableAnual, promedio: r.promedioVariableMensual, mesBajo: Math.min(...(llenos.length ? llenos : [0])), declara: r.debeDeclarar })} />
            </div>
          )}
        </>
      )}
    </section>
  );
}
