import type { ReactNode } from 'react';
import { fmtMoneda } from '../lib/format';
import { aPixeles } from './escalas';
import { Figura } from './Figura';
import {
  ETAPAS_SAS, MARGEN_CONTRIBUCION_DEMO, ZONAS_RIMPE, esDemo, etapaSas, modeloCargas, modeloEquilibrio, modeloEscalera, modeloFlujo, modeloInteres, modeloLimite,
  modeloPlazos, modeloPrecio, modeloRegimen, modeloVan, posTope,
} from './modelos';

const M = (n: number) => fmtMoneda(n, true);

/** Pictogramas de 24 × 24, dibujados con trazo; se escalan dentro de cada diagrama. */
const PIC: Record<string, ReactNode> = {
  iva: (<><path d="M7 3h10v18l-2.5-1.5L12 21l-2.5-1.5L7 21V3Z" /><path d="M14.5 9l-5 6" /><circle cx="9.5" cy="9" r=".9" /><circle cx="14.5" cy="15" r=".9" /></>),
  retencion: (<><circle cx="12" cy="5.5" r="3" /><path d="M12 10.5v3.5m-2-1.8 2 2 2-2M4 16h16l-2 5H6z" /></>),
  iess: (<><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M12 9v6M9 12h6" /></>),
  base: (<><path d="M3 21h18" /><rect x="5" y="12" width="3.5" height="9" rx=".8" /><rect x="10.3" y="7" width="3.5" height="14" rx=".8" /><rect x="15.5" y="3" width="3.5" height="18" rx=".8" /></>),
  persona: (<><circle cx="12" cy="7" r="3.2" /><path d="M5.5 21v-3a6.5 6.5 0 0 1 13 0v3z" /></>),
  moneda: (<><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5v9M9.5 10.2c0-1.2 1-1.9 2.5-1.9s2.5.7 2.5 1.8c0 2.3-5 1.3-5 3.7 0 1.1 1 1.8 2.5 1.8s2.5-.7 2.5-1.8" /></>),
  camion: (<><path d="M2 6h11v10H2zM13 9h4l3 3v4h-7" /><circle cx="6" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></>),
  caja: (<><path d="M3 8l9-5 9 5v8l-9 5-9-5z" /><path d="M3 8l9 5 9-5M12 13v8" /></>),
  carrito: (<><path d="M3 4h3l2 11h10l2-8H7" /><circle cx="9" cy="19" r="1.6" /><circle cx="17" cy="19" r="1.6" /></>),
  doc: (<><path d="M6 3h9l4 4v14H6z" /><path d="M15 3v4h4M9 12h7M9 16h5" /></>),
  tienda: (<><path d="M3 10l2-6h14l2 6M3 10h18M5 10v10h14V10" /><path d="M10 20v-5h4v5" /></>),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  equis: <path d="M6 6l12 12M18 6L6 18" />,
  alerta: <path d="M12 8v5m0 3.5h.01M10.3 4.2 2.6 18a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0Z" />,
  bandera: <path d="M5 21V4m0 0h11l-2 4 2 4H5" />,
};

function Pic({ n, x, y, s = 2, clase = 'dg-trazo' }: { n: keyof typeof PIC; x: number; y: number; s?: number; clase?: string }) {
  return <g transform={`translate(${x} ${y}) scale(${s})`} className={clase}>{PIC[n]}</g>;
}

const Etiqueta = ({ x, y, children, ancla = 'middle', tam = 14, clase = 'dg-texto-n' }: { x: number; y: number; children: ReactNode; ancla?: 'start' | 'middle' | 'end'; tam?: number; clase?: string }) => (
  <text x={x} y={y} textAnchor={ancla} fontSize={tam} className={clase}>{children}</text>
);

/** Marca "Ejemplo" cuando el diagrama usa un dato de muestra y no el del usuario. */
const Ejemplo = ({ demo }: { demo: boolean }) => demo ? (
  <g><rect x="258" y="6" width="76" height="22" rx="11" className="dg-fondo-suave dg-borde" /><text x="296" y="21" textAnchor="middle" fontSize="12" className="dg-texto-n">Ejemplo</text></g>
) : null;

/* ───────── Dependencia 0: glosario ───────── */
export function Glosario() {
  const fichas: { n: keyof typeof PIC; t: string; x: number; y: number }[] = [
    { n: 'iva', t: 'IVA', x: 10, y: 8 }, { n: 'retencion', t: 'Retención', x: 176, y: 8 },
    { n: 'iess', t: 'IESS', x: 10, y: 140 }, { n: 'base', t: 'Base', x: 176, y: 140 },
  ];
  return (
    <Figura alto={270} titulo="Cuatro palabras clave" desc="Cuatro pictogramas: IVA, retención, IESS y base imponible.">
      {() => fichas.map((f) => (
        <g key={f.t}>
          <rect x={f.x} y={f.y} width="154" height="122" rx="18" className="dg-fondo-suave dg-borde" />
          <Pic n={f.n} x={f.x + 53} y={f.y + 14} s={2.2} />
          <Etiqueta x={f.x + 77} y={f.y + 104} tam={19} clase="dg-texto-n dg-fuerte">{f.t}</Etiqueta>
        </g>
      ))}
    </Figura>
  );
}

/* ───────── Dependencia 1: base frente al límite ───────── */
export function EscalaLimite({ sueldo }: { sueldo: number }) {
  const m = modeloLimite(sueldo);
  const X0 = 20, X1 = 320;
  const xb = aPixeles(m.posBase, X0, X1), xl = aPixeles(m.posLimite, X0, X1);
  return (
    <Figura alto={228} titulo="Tu base frente al límite"
      desc={`Con un sueldo de ${M(m.sueldo)} tu base imponible anual es ${M(m.base)}. El límite sin impuesto es ${M(m.limite)}. ${m.bajo ? `Estás bajo el límite por ${M(m.falta)}.` : `Superas el límite por ${M(-m.falta)}.`}`}>
      {({ patron }) => (
        <>
          <Ejemplo demo={esDemo(sueldo)} />
          <Pic n="moneda" x={14} y={8} s={1.9} />
          <Etiqueta x={64} y={38} ancla="start" tam={28} clase="dg-texto-n dg-fuerte">{M(m.base)}</Etiqueta>
          <rect x={X0} y="110" width={xl - X0} height="40" rx="8" className="dg-fondo-suave dg-borde" />
          <rect x={xl} y="110" width={X1 - xl} height="40" rx="8" fill={patron('rayas')} className="dg-borde" />
          <Pic n="check" x={X0 + 8} y={116} s={1.2} />
          <Etiqueta x={(X0 + xl) / 2 + 10} y={136} tam={15} clase="dg-texto-n dg-fuerte">Exento</Etiqueta>
          <Etiqueta x={(xl + X1) / 2} y={136} tam={15} clase="dg-texto-n dg-fuerte">Paga</Etiqueta>
          <line x1={xl} y1="100" x2={xl} y2="190" className="dg-linea-fuerte" strokeDasharray="5 4" />
          <Etiqueta x={xl} y={210} tam={17} clase="dg-texto-n dg-fuerte">{M(m.limite)}</Etiqueta>
          <path d={`M${xb} 106 l-11 -22 h22 z`} className="dg-marca" />
          <Etiqueta x={Math.min(Math.max(xb, 36), 304)} y={78} tam={14} clase="dg-texto-n dg-fuerte">Tú</Etiqueta>
          <g transform={`translate(${xb} 160)`}><circle r="11" className="dg-marca" /><g transform="translate(-9 -9) scale(.75)" className="dg-trazo-claro">{PIC[m.bajo ? 'check' : 'alerta']}</g></g>
        </>
      )}
    </Figura>
  );
}

/* ───────── Dependencia 2: cargas y tope ───────── */
export function CargasTope({ cargas, gastosMes }: { cargas: number; gastosMes: number }) {
  const m = modeloCargas(cargas, gastosMes);
  const X0 = 20, X1 = 320;
  const xg = aPixeles(m.posGasto, X0, X1), xt = aPixeles(posTope(m), X0, X1);
  return (
    <Figura alto={290} titulo="Cargas y tope de gastos"
      desc={`Con ${m.cargas} cargas familiares tu tope de gastos deducibles es ${M(m.tope)} al año. Tus gastos son ${M(m.gastosAnual)}. ${m.excede ? 'Superas el tope.' : `Te quedan ${M(m.margen)}.`}`}>
      {({ patron }) => (
        <>
          <Ejemplo demo={esDemo(gastosMes)} />
          {m.personas.map((c, i) => (
            <g key={i}>
              <Pic n="persona" x={14 + i * 62} y={26} s={2.2} clase={c ? 'dg-trazo dg-persona-llena' : 'dg-trazo dg-persona-vacia'} />
            </g>
          ))}
          <Etiqueta x={170} y={114} tam={26} clase="dg-texto-n dg-fuerte">{m.cargas === 0 ? 'Sin cargas' : `× ${m.cargas}`}</Etiqueta>
          <rect x={X0} y="162" width={X1 - X0} height="34" rx="8" className="dg-fondo-suave dg-borde" />
          <rect x={X0} y="162" width={Math.max(2, Math.min(xg, xt) - X0)} height="34" rx="8" className="dg-acento" />
          {m.excede && <rect x={xt} y="162" width={xg - xt} height="34" fill={patron('rayas')} className="dg-borde-alerta" />}
          <line x1={xt} y1="150" x2={xt} y2="210" className="dg-linea-fuerte" strokeWidth="3" />
          <Pic n="bandera" x={xt - 2} y={124} s={1.3} />
          <Etiqueta x={xt} y={236} tam={17} clase="dg-texto-n dg-fuerte">{`Tope ${M(m.tope)}`}</Etiqueta>
          <Etiqueta x={X0} y={266} ancla="start" tam={15} clase="dg-texto-n">{`Gastos ${M(m.gastosAnual)}`}</Etiqueta>
          <g transform="translate(300 254)"><circle r="12" className="dg-marca" /><g transform="translate(-9 -9) scale(.75)" className="dg-trazo-claro">{PIC[m.excede ? 'alerta' : 'check']}</g></g>
        </>
      )}
    </Figura>
  );
}

/* ───────── Dependencia 3: flujo del sueldo ───────── */
function Monedas({ n, x, y }: { n: number; x: number; y: number }) {
  return <g>{Array.from({ length: n }, (_, i) => <ellipse key={i} cx={x} cy={y - i * 7} rx="20" ry="7.5" className="dg-moneda" />)}</g>;
}
export function FlujoSueldo({ sueldo }: { sueldo: number }) {
  const m = modeloFlujo(sueldo);
  const cajas = [
    { x: 8, t: 'Sueldo', v: M(m.sueldo), pic: 'moneda' as const },
    { x: 124, t: 'IESS', v: `− ${M(m.iess)}`, pic: 'iess' as const },
    { x: 240, t: 'Líquido', v: M(m.liquido), pic: 'check' as const },
  ];
  const monedas = [
    { x: 56, n: m.monedas3, t: '13.º', v: M(m.decimo3) },
    { x: 170, n: m.monedas4, t: '14.º', v: M(m.decimo4) },
    { x: 284, n: m.monedasFondo, t: 'Fondo', v: M(m.fondo) },
  ];
  return (
    <Figura alto={304} titulo="Del sueldo al líquido"
      desc={`Sueldo ${M(m.sueldo)}, menos aporte al IESS ${M(m.iess)}, líquido ${M(m.liquido)}. Aparte: décimo tercero ${M(m.decimo3)}, décimo cuarto ${M(m.decimo4)} y fondo de reserva mensual ${M(m.fondo)}.`}>
      {() => (
        <>
          <Ejemplo demo={esDemo(sueldo)} />
          {cajas.map((c, i) => (
            <g key={c.t}>
              <rect x={c.x} y="34" width="92" height="116" rx="16" className={i === 2 ? 'dg-acento-suave dg-borde' : 'dg-fondo-suave dg-borde'} />
              <Pic n={c.pic} x={c.x + 30} y={42} s={1.3} />
              <Etiqueta x={c.x + 46} y={98} tam={15} clase="dg-texto-n dg-fuerte">{c.t}</Etiqueta>
              <Etiqueta x={c.x + 46} y={128} tam={16} clase="dg-texto-n">{c.v}</Etiqueta>
              {i < 2 && <path d={`M${c.x + 95} 92 h17 m-6 -6 l6 6 -6 6`} className="dg-flecha" />}
            </g>
          ))}
          {monedas.map((c) => (
            <g key={c.t}>
              <Monedas n={c.n} x={c.x} y={238} />
              <Etiqueta x={c.x} y={266} tam={15} clase="dg-texto-n dg-fuerte">{c.t}</Etiqueta>
              <Etiqueta x={c.x} y={288} tam={14} clase="dg-texto-n">{c.v}</Etiqueta>
            </g>
          ))}
          <path d="M20 176h300" className="dg-linea" strokeDasharray="3 5" />
        </>
      )}
    </Figura>
  );
}

/* ───────── Dependencia 4 a 7: escalera de tramos ───────── */
export function EscaleraTramos({ nivel, sueldo }: { nivel: number; sueldo: number }) {
  const m = modeloEscalera(nivel, sueldo, 120);
  const n = m.peldanos.length, ancho = 300 / n, base = 220;
  const aqui = m.peldanos.find((p) => p.aqui);
  const xAqui = aqui ? 20 + (aqui.indice - 1) * ancho + ancho / 2 : 20 + ancho / 2 - 4;
  const yAqui = aqui ? base - aqui.altura : base;
  return (
    <Figura alto={300} titulo="Escalera de tramos"
      desc={`Nueve escalones de tasa creciente, del 5 % al 37 %. ${m.tramoUsuario === 0 ? 'Con tu base aún no pagas impuesto.' : `Con tu base estás en el escalón de ${Math.round(m.tasaUsuario * 100)} %, con impuesto causado de ${M(m.impuesto)}.`} Los escalones de este nivel van resaltados.`}>
      {({ patron }) => (
        <>
          <Ejemplo demo={esDemo(sueldo)} />
          <Etiqueta x={14} y={36} ancla="start" tam={30} clase="dg-texto-n dg-fuerte">{m.tramoUsuario === 0 ? '0 %' : `${Math.round(m.tasaUsuario * 100)} %`}</Etiqueta>
          {m.peldanos.map((p, i) => {
            const x = 20 + i * ancho;
            return (
              <g key={p.indice}>
                <rect x={x + 1.5} y={base - p.altura} width={ancho - 3} height={p.altura} rx="4" fill={p.delNivel ? undefined : patron('puntos')} className={p.delNivel ? 'dg-acento dg-borde-fuerte' : 'dg-borde-tenue'} />
                <Etiqueta x={x + ancho / 2} y={base + 18} tam={p.delNivel ? 13 : 11} clase={p.delNivel ? 'dg-texto-n dg-fuerte' : 'dg-texto-n'}>{`${Math.round(p.tasa * 100)}`}</Etiqueta>
              </g>
            );
          })}
          <line x1="14" y1={base} x2="326" y2={base} className="dg-linea-fuerte" />
          <g transform={`translate(${xAqui} ${yAqui})`}>
            <circle cy="-30" r="9" className="dg-marca" /><path d="M-10 -2v-8a10 10 0 0 1 20 0v8z" className="dg-marca" />
          </g>
          <Etiqueta x={Math.min(Math.max(xAqui, 22), 318)} y={yAqui - 48} tam={14} clase="dg-texto-n dg-fuerte">Tú</Etiqueta>
          <Etiqueta x={326} y={290} ancla="end" tam={22} clase="dg-texto-n dg-fuerte">{M(m.impuesto)}</Etiqueta>
          <Pic n="moneda" x={14} y={268} s={1.3} />
        </>
      )}
    </Figura>
  );
}

/* ───────── Empresa 0: lista de papeles (HTML accesible) ───────── */
export function ChecklistPapeles({ marcados, onAlternar }: { marcados: Record<string, boolean>; onAlternar: (id: string) => void }) {
  const items: { id: string; t: string; n: keyof typeof PIC }[] = [{ id: 'ruc', t: 'RUC', n: 'doc' }, { id: 'patente', t: 'Patente', n: 'tienda' }];
  return (
    <div className="papeles" role="group" aria-label="Papeles para empezar">
      {items.map((it) => {
        const on = !!marcados[it.id];
        return (
          <button key={it.id} type="button" role="checkbox" aria-checked={on} className={`papel${on ? ' papel-on' : ''}`} onClick={() => onAlternar(it.id)}>
            <svg viewBox="0 0 24 24" width="64" height="64" className="dg-trazo" aria-hidden="true" focusable="false">{PIC[it.n]}</svg>
            <span className="papel-nombre">{it.t}</span>
            <span className="papel-marca" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="26" height="26" className="dg-trazo-claro" focusable="false">{on ? PIC.check : null}</svg>
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ───────── Empresa 1: costo, ganancia e IVA ───────── */
export function BarraPrecio({ ventas }: { ventas: number }) {
  const m = modeloPrecio(ventas);
  const X0 = 20, W = 300;
  const w1 = m.pctCosto * W, w2 = m.pctMargen * W, w3 = m.pctIva * W;
  const leyenda = [
    { t: 'Costo', v: m.costo, x: 20, clase: 'dg-costo' }, { t: 'Ganancia', v: m.margen, x: 120, clase: 'dg-acento' }, { t: 'IVA', v: m.iva, x: 240, clase: '' },
  ];
  return (
    <Figura alto={250} titulo="Costo, ganancia e IVA"
      desc={`De una venta de ${M(m.ventas)} más IVA, el cliente paga ${M(m.total)}: costo ${M(m.costo)}, ganancia ${M(m.margen)} e IVA ${M(m.iva)}, que es del SRI.`}>
      {({ patron }) => (
        <>
          <Ejemplo demo={esDemo(ventas)} />
          <Pic n="carrito" x={14} y={6} s={1.8} />
          <Etiqueta x={64} y={38} ancla="start" tam={28} clase="dg-texto-n dg-fuerte">{M(m.total)}</Etiqueta>
          <rect x={X0} y="84" width={w1} height="64" rx="10" className="dg-costo dg-borde" />
          <rect x={X0 + w1} y="84" width={w2} height="64" className="dg-acento dg-borde" />
          <rect x={X0 + w1 + w2} y="84" width={w3} height="64" rx="10" fill={patron('rayas')} className="dg-borde-fuerte" />
          {leyenda.map((l) => (
            <g key={l.t}>
              <rect x={l.x} y="176" width="20" height="20" rx="5" fill={l.t === 'IVA' ? patron('rayas') : undefined} className={`${l.clase} dg-borde-fuerte`} />
              <Etiqueta x={l.x + 28} y={192} ancla="start" tam={15} clase="dg-texto-n dg-fuerte">{l.t}</Etiqueta>
              <Etiqueta x={l.x + 28} y={218} ancla="start" tam={16} clase="dg-texto-n">{M(l.v)}</Etiqueta>
            </g>
          ))}
        </>
      )}
    </Figura>
  );
}

/* ───────── Empresa 2: proveedor, inventario, venta y plazos ───────── */
export function FlujoPlazos({ ventas }: { ventas: number }) {
  const m = modeloPlazos(ventas);
  const X0 = 20, X1 = 320;
  const xp = aPixeles(m.posPago, X0, X1), xc = aPixeles(m.posCobro, X0, X1);
  return (
    <Figura alto={270} titulo="Proveedor, inventario y venta"
      desc={`Pagas al proveedor a los ${m.diasPago} días. Tu mercadería está ${m.diasInventario} días en inventario y cobras ${m.diasCobro} días después de vender. Tu dinero queda ${m.brecha} días fuera, unos ${M(m.capital)}.`}>
      {() => (
        <>
          <Ejemplo demo={esDemo(ventas)} />
          {[{ n: 'camion' as const, x: 20 }, { n: 'caja' as const, x: 140 }, { n: 'carrito' as const, x: 260 }].map((c, i) => (
            <g key={c.n}>
              <rect x={c.x} y="36" width="60" height="60" rx="16" className="dg-fondo-suave dg-borde" />
              <Pic n={c.n} x={c.x + 9} y={45} s={1.8} />
              {i < 2 && <path d={`M${c.x + 68} 66 h40 m-7 -7 l7 7 -7 7`} className="dg-flecha" />}
            </g>
          ))}
          <rect x={X0} y="156" width={X1 - X0} height="14" rx="7" className="dg-fondo-suave dg-borde" />
          <rect x={xp} y="156" width={xc - xp} height="14" className="dg-acento" opacity=".85" />
          <line x1={xp} y1="142" x2={xp} y2="184" className="dg-linea-fuerte" strokeWidth="3" />
          <line x1={xc} y1="142" x2={xc} y2="184" className="dg-linea-fuerte" strokeWidth="3" />
          <Etiqueta x={xp} y={206} tam={16} clase="dg-texto-n dg-fuerte">Pago</Etiqueta>
          <Etiqueta x={xc} y={206} tam={16} clase="dg-texto-n dg-fuerte">Cobro</Etiqueta>
          <Etiqueta x={(xp + xc) / 2} y={134} tam={20} clase="dg-texto-n dg-fuerte">{`${m.brecha} días`}</Etiqueta>
          <Pic n="moneda" x={14} y={226} s={1.4} />
          <Etiqueta x={56} y={250} ancla="start" tam={22} clase="dg-texto-n dg-fuerte">{M(m.capital)}</Etiqueta>
        </>
      )}
    </Figura>
  );
}

/* ───────── Empresa 3: equilibrio ───────── */
export function GraficoEquilibrio({ ventas }: { ventas: number }) {
  const m = modeloEquilibrio(ventas);
  const X0 = 24, X1 = 322, Y0 = 220, Y1 = 66;
  const px = (v: number) => aPixeles(v / m.techo, X0, X1);
  const py = (v: number) => Y0 - (Math.min(v, m.techo) / m.techo) * (Y0 - Y1);
  const costo = (v: number) => m.fijos + (1 - MARGEN_CONTRIBUCION_DEMO) * v;
  const xe = px(m.equilibrio), xv = px(m.ventas);
  return (
    <Figura alto={290} titulo="Punto de equilibrio"
      desc={`Con costos fijos de ${M(m.fijos)} al mes y un margen del 40 %, empiezas a ganar desde ${M(m.equilibrio)} de ventas. Tus ventas son ${M(m.ventas)}: ${m.gana ? 'ganas' : 'aún pierdes'} ${M(Math.abs(m.resultado))}.`}>
      {({ patron }) => (
        <>
          <Ejemplo demo={esDemo(ventas)} />
          <rect x={X0} y={Y1} width={xe - X0} height={Y0 - Y1} fill={patron('rayas')} className="dg-borde-tenue" />
          <rect x={xe} y={Y1} width={X1 - xe} height={Y0 - Y1} className="dg-acento-suave" />
          <path d={`M${X0} ${Y0}H${X1}M${X0} ${Y0}V${Y1}`} className="dg-linea-fuerte" />
          <path d={`M${X0} ${py(0)}L${X1} ${py(m.techo)}`} className="dg-linea-ingreso" />
          <path d={`M${X0} ${py(costo(0))}L${X1} ${py(costo(m.techo))}`} className="dg-linea-costo" />
          <Etiqueta x={X1} y={py(m.techo) - 10} ancla="end" tam={15} clase="dg-texto-n dg-fuerte">Ventas</Etiqueta>
          <Etiqueta x={X0 + 8} y={py(costo(0)) - 10} ancla="start" tam={15} clase="dg-texto-n dg-fuerte">Costos</Etiqueta>
          <circle cx={xe} cy={py(m.equilibrio)} r="7" className="dg-marca" />
          <Etiqueta x={xe} y={py(m.equilibrio) - 16} tam={17} clase="dg-texto-n dg-fuerte">{M(m.equilibrio)}</Etiqueta>
          <line x1={xv} y1={Y0} x2={xv} y2={Y1} className="dg-linea-fuerte" strokeDasharray="5 4" />
          <path d={`M${xv} ${Y0 + 4} l-9 14 h18 z`} className="dg-marca" />
          <Etiqueta x={Math.min(Math.max(xv, 24), 316)} y={Y0 + 38} tam={14} clase="dg-texto-n dg-fuerte">Tú</Etiqueta>
          <g transform={`translate(${X0 + 22} ${Y0 - 22})`}><circle r="13" className="dg-blanco" /><g transform="translate(-9 -9) scale(.75)" className="dg-trazo">{PIC.equis}</g></g>
          <g transform={`translate(${X1 - 22} ${Y0 - 22})`}><circle r="13" className="dg-blanco" /><g transform="translate(-9 -9) scale(.75)" className="dg-trazo">{PIC.check}</g></g>
        </>
      )}
    </Figura>
  );
}

/* ───────── Empresa 4: escala RIMPE ───────── */
export function EscalaRegimen({ ventas }: { ventas: number }) {
  const m = modeloRegimen(ventas);
  const X0 = 20, X1 = 320;
  const zonas = ['Popular', 'Emprendedor', 'General'];
  const inicios = ZONAS_RIMPE.map((_, i) => ZONAS_RIMPE.slice(0, i).reduce((a, b) => a + b, 0));
  const xm = aPixeles(m.pos, X0, X1);
  return (
    <Figura alto={222} titulo="Tu régimen según tus ventas"
      desc={`Tus ventas del año son ${M(m.anual)}: te corresponde ${m.regimen}. Los topes son ${M(20000)} y ${M(300000)} al año.`}>
      {({ patron }) => (
        <>
          <Ejemplo demo={esDemo(ventas)} />
          <Pic n="tienda" x={14} y={6} s={1.8} />
          <Etiqueta x={64} y={38} ancla="start" tam={26} clase="dg-texto-n dg-fuerte">{M(m.anual)}</Etiqueta>
          {ZONAS_RIMPE.map((w, i) => {
            const x = aPixeles(inicios[i], X0, X1);
            const ancho = w * (X1 - X0);
            return (
              <g key={zonas[i]}>
                <rect x={x} y="100" width={ancho} height="56" rx={i === 1 ? 0 : 10} fill={i === 1 ? patron('puntos') : i === 2 ? patron('rayas') : undefined} className={i === 0 ? 'dg-fondo-suave dg-borde' : 'dg-borde'} />
                <Etiqueta x={x + ancho / 2} y={134} tam={i === 1 ? 13 : 14} clase="dg-texto-n dg-fuerte">{zonas[i]}</Etiqueta>
              </g>
            );
          })}
          {m.posCortes.map((c, i) => (
            <g key={i}>
              <line x1={aPixeles(c, X0, X1)} y1="96" x2={aPixeles(c, X0, X1)} y2="176" className="dg-linea-fuerte" />
              <Etiqueta x={aPixeles(c, X0, X1)} y={198} tam={15} clase="dg-texto-n dg-fuerte">{i === 0 ? '$20.000' : '$300.000'}</Etiqueta>
            </g>
          ))}
          <path d={`M${xm} 96 l-11 -20 h22 z`} className="dg-marca" />
          <Etiqueta x={Math.min(Math.max(xm, 30), 310)} y={68} tam={14} clase="dg-texto-n dg-fuerte">Tú</Etiqueta>
        </>
      )}
    </Figura>
  );
}

/* ───────── Empresa 5: interés compuesto ───────── */
export function CurvaInteres({ ventas }: { ventas: number }) {
  const m = modeloInteres(ventas);
  const X0 = 24, X1 = 316, Y0 = 220, Y1 = 60;
  const max = m.final;
  const pt = (a: number, v: number) => [aPixeles(a / m.anios, X0, X1), Y0 - (v / max) * (Y0 - Y1)] as const;
  const linea = (f: (p: (typeof m.serie)[number]) => number) => m.serie.map((p, i) => { const [x, y] = pt(p.anio, f(p)); return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; }).join('');
  const [xf, yf] = pt(m.anios, m.final);
  const [, ys] = pt(m.anios, m.finalSimple);
  return (
    <Figura alto={312} titulo="Interés compuesto"
      desc={`Con ${M(m.capital)} al ${Math.round(m.tasa * 100)} % anual, en ${m.anios} años tendrías ${M(m.final)} con interés compuesto y ${M(m.finalSimple)} con interés simple.`}>
      {() => (
        <>
          <Ejemplo demo={esDemo(ventas)} />
          <path d={`${linea((p) => p.compuesto)}L${X1} ${Y0}L${X0} ${Y0}Z`} className="dg-acento-suave" />
          <path d={`M${X0} ${Y1 - 20}V${Y0}H${X1}`} className="dg-linea-fuerte" />
          <path d={linea((p) => p.simple)} className="dg-linea-costo" />
          <path d={linea((p) => p.compuesto)} className="dg-linea-ingreso" />
          <circle cx={xf} cy={yf} r="7" className="dg-marca" />
          <Etiqueta x={xf - 6} y={yf - 14} ancla="end" tam={20} clase="dg-texto-n dg-fuerte">{M(m.final)}</Etiqueta>
          <Etiqueta x={xf} y={ys + 28} ancla="end" tam={15} clase="dg-texto-n">{M(m.finalSimple)}</Etiqueta>
          <Etiqueta x={X0} y={Y0 + 22} ancla="start" tam={13} clase="dg-texto-n">0</Etiqueta>
          <Etiqueta x={X1} y={Y0 + 22} ancla="end" tam={13} clase="dg-texto-n">{`${m.anios} años`}</Etiqueta>
          <line x1={X0} y1={Y0 + 48} x2={X0 + 40} y2={Y0 + 48} className="dg-linea-ingreso" />
          <Etiqueta x={X0 + 48} y={Y0 + 53} ancla="start" tam={15} clase="dg-texto-n dg-fuerte">Compuesto</Etiqueta>
          <line x1={X0 + 170} y1={Y0 + 48} x2={X0 + 210} y2={Y0 + 48} className="dg-linea-costo" />
          <Etiqueta x={X0 + 218} y={Y0 + 53} ancla="start" tam={15} clase="dg-texto-n dg-fuerte">Simple</Etiqueta>
        </>
      )}
    </Figura>
  );
}

/* ───────── Empresa 6: flujos y VAN ───────── */
export function BarrasVan({ ventas }: { ventas: number }) {
  const m = modeloVan(ventas, 0.1, 4, 100);
  const eje = 84, ancho = 40, sep = 62;
  return (
    <Figura alto={284} titulo="Flujos y VAN"
      desc={`Inviertes ${M(m.inversion)} y recibes ${M(m.flujos[0])} al año durante ${m.flujos.length} años. Con una tasa de ${Math.round(m.tasa * 100)} %, el VAN es ${M(m.van)}: ${m.positivo ? 'la inversión vale la pena' : 'la inversión no se recupera'}.`}>
      {({ patron }) => (
        <>
          <Ejemplo demo={esDemo(ventas)} />
          {m.barras.map((b, i) => {
            const x = 22 + i * sep;
            return (
              <g key={b.anio}>
                <rect x={x} y={b.valor < 0 ? eje : eje - b.alto} width={ancho} height={b.alto} rx="5" fill={b.valor < 0 ? patron('rayas') : undefined} className={b.valor < 0 ? 'dg-borde-fuerte' : 'dg-acento dg-borde-fuerte'} />
                <Etiqueta x={x + ancho / 2} y={b.valor < 0 ? eje + b.alto + 18 : eje - b.alto - 8} tam={13} clase="dg-texto-n">{M(Math.abs(b.valor))}</Etiqueta>
                <Etiqueta x={x + ancho / 2} y={b.valor < 0 ? eje - 8 : eje + 20} tam={13} clase="dg-texto-n">{String(b.anio)}</Etiqueta>
              </g>
            );
          })}
          <line x1="14" y1={eje} x2="326" y2={eje} className="dg-linea-fuerte" />
          <rect x="14" y="222" width="312" height="48" rx="14" className={m.positivo ? 'dg-acento-suave dg-borde-fuerte' : 'dg-fondo-suave dg-borde-alerta'} />
          <Pic n={m.positivo ? 'check' : 'alerta'} x={24} y={229} s={1.4} />
          <Etiqueta x={64} y={254} ancla="start" tam={17} clase="dg-texto-n dg-fuerte">VAN</Etiqueta>
          <Etiqueta x={316} y={254} ancla="end" tam={24} clase="dg-texto-n dg-fuerte">{`${m.van < 0 ? '− ' : '+ '}${M(Math.abs(m.van))}`}</Etiqueta>
        </>
      )}
    </Figura>
  );
}

/* ───────── Empresa 7: etapas hacia la SAS ───────── */
export function EtapasSas({ ventas }: { ventas: number }) {
  const etapa = etapaSas(ventas);
  return (
    <Figura alto={262} titulo="Etapas hacia la SAS"
      desc={`Cuatro etapas: ${ETAPAS_SAS.join(', ')}. Con tus ventas, la etapa que te toca es ${ETAPAS_SAS[etapa]}.`}>
      {() => (
        <>
          <Ejemplo demo={esDemo(ventas)} />
          {ETAPAS_SAS.map((t, i) => {
            const x = 14 + i * 78, alto = 50 + i * 36, y = 232 - alto;
            const hecho = i < etapa, aqui = i === etapa;
            return (
              <g key={t}>
                <rect x={x} y={y} width="72" height={alto} rx="10" className={aqui ? 'dg-acento dg-borde-fuerte' : hecho ? 'dg-acento-suave dg-borde' : 'dg-fondo-suave dg-borde-tenue'} />
                {hecho && <Pic n="check" x={x + 22} y={y + 8} s={1.1} />}
                <Etiqueta x={x + 36} y={248} tam={15} clase="dg-texto-n dg-fuerte">{t}</Etiqueta>
                {aqui && (<g transform={`translate(${x + 36} ${y - 6})`}><circle cy="-30" r="9" className="dg-marca" /><path d="M-10 -2v-8a10 10 0 0 1 20 0v8z" className="dg-marca" /></g>)}
              </g>
            );
          })}
        </>
      )}
    </Figura>
  );
}

/** Tarjeta de ruta: pictograma de la persona con sueldo o del local propio. */
export function PictogramaRuta({ ruta, tam = 56 }: { ruta: 'dependencia' | 'empresa'; tam?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={tam} height={tam} className="dg-trazo" aria-hidden="true" focusable="false">
      {ruta === 'dependencia' ? (<><circle cx="9" cy="7" r="3" /><path d="M3 20v-3a6 6 0 0 1 12 0v3" /><rect x="14.5" y="11" width="7" height="9" rx="1.2" /><path d="M16.5 14h3M16.5 17h2" /></>) : PIC.tienda}
    </svg>
  );
}
