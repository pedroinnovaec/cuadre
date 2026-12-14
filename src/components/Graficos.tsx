import type { FlujoMes } from '../core';
import { fmtMoneda } from '../lib/format';

const W = 320, H = 200, M = { t: 12, r: 12, b: 28, l: 44 };

export function GraficoEquilibrio({ precio, costoVar, fijos, equilibrio, ventas }: { precio: number; costoVar: number; fijos: number; equilibrio: number | null; ventas?: number }) {
  const qMax = Math.max(1, Math.ceil(Math.max((equilibrio ?? 0) * 1.6, ventas ?? 0, 10)));
  const yMax = Math.max(precio * qMax, fijos + costoVar * qMax, 1);
  const x = (q: number) => M.l + (q / qMax) * (W - M.l - M.r);
  const y = (v: number) => H - M.b - (v / yMax) * (H - M.t - M.b);
  const ing = `${x(0)},${y(0)} ${x(qMax)},${y(precio * qMax)}`;
  const cos = `${x(0)},${y(fijos)} ${x(qMax)},${y(fijos + costoVar * qMax)}`;
  return (
    <figure className="grafico">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Gráfico de ingresos contra costos. ${equilibrio !== null ? `Se cruzan en ${equilibrio} unidades.` : 'No se cruzan.'}`}>
        <line x1={M.l} y1={H - M.b} x2={W - M.r} y2={H - M.b} className="eje" />
        <line x1={M.l} y1={M.t} x2={M.l} y2={H - M.b} className="eje" />
        <text x={M.l - 4} y={M.t + 8} textAnchor="end" className="txt">{fmtMoneda(yMax, true)}</text>
        <text x={M.l - 4} y={H - M.b} textAnchor="end" className="txt">$0</text>
        <text x={W - M.r} y={H - 8} textAnchor="end" className="txt">{qMax} unid.</text>
        <polyline points={ing} className="linea-ingresos" fill="none" />
        <polyline points={cos} className="linea-costos" fill="none" strokeDasharray="6 4" />
        {equilibrio !== null && equilibrio <= qMax && (
          <g>
            <circle cx={x(equilibrio)} cy={y(precio * equilibrio)} r="5" className="punto" />
            <text x={x(equilibrio)} y={H - 8} textAnchor="middle" className="txt">{equilibrio}</text>
          </g>
        )}
      </svg>
      <figcaption>
        <span className="leyenda"><i className="sw ingresos" /> Ingresos (línea continua)</span>
        <span className="leyenda"><i className="sw costos" /> Costos totales (línea punteada)</span>
        <span className="leyenda"><i className="sw punto-l" /> Punto de equilibrio</span>
      </figcaption>
    </figure>
  );
}

export function GraficoFlujo({ datos }: { datos: FlujoMes[] }) {
  const max = Math.max(1, ...datos.map((d) => Math.abs(d.saldo)));
  const hasNeg = datos.some((d) => d.saldo < 0);
  const base = hasNeg ? (H - M.b + M.t) / 2 : H - M.b;
  const escala = (base - M.t) / max;
  const bw = (W - M.l - M.r) / datos.length;
  return (
    <figure className="grafico">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Barras con el saldo de efectivo al final de cada mes">
        <line x1={M.l} y1={base} x2={W - M.r} y2={base} className="eje" />
        <text x={M.l - 4} y={M.t + 8} textAnchor="end" className="txt">{fmtMoneda(max, true)}</text>
        {datos.map((d, i) => {
          const h = Math.abs(d.saldo) * escala;
          const neg = d.saldo < 0;
          const bx = M.l + i * bw + bw * 0.15;
          return (
            <g key={d.mes}>
              <rect x={bx} y={neg ? base : base - h} width={bw * 0.7} height={Math.max(h, 1)} className={neg ? 'barra-neg' : 'barra-pos'} />
              <text x={bx + bw * 0.35} y={H - 8} textAnchor="middle" className="txt">M{d.mes}</text>
              <text x={bx + bw * 0.35} y={neg ? base + h + 10 : base - h - 3} textAnchor="middle" className="txt">{neg ? '▼' : '▲'}</text>
            </g>
          );
        })}
      </svg>
      <figcaption>
        <span className="leyenda"><i className="sw ingresos" /> ▲ Saldo positivo</span>
        <span className="leyenda"><i className="sw costos" /> ▼ Saldo negativo (te quedas sin efectivo)</span>
      </figcaption>
    </figure>
  );
}
