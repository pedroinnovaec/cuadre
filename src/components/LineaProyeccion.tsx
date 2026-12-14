import { fmtMoneda } from '../lib/format';

export interface Serie { id: string; nombre: string; valores: number[]; discontinua?: boolean }

const W = 320, H = 190, M = { t: 14, r: 12, b: 26, l: 46 };

/**
 * Línea de 12 meses «si sigues así». Cada serie se distingue por el trazo (continuo / punteado), no solo por color.
 * Los meses con saldo negativo llevan marca ▼ y el eje cero se dibuja cuando hace falta.
 */
export function LineaProyeccion({ series, etiquetaMes = (i) => `M${i}`, resumen, paso = 3 }: { series: Serie[]; etiquetaMes?: (i: number) => string; resumen: string; paso?: number }) {
  const todos = series.flatMap((s) => s.valores);
  const max = Math.max(1, ...todos, 0);
  const min = Math.min(0, ...todos);
  const n = Math.max(...series.map((s) => s.valores.length), 2) - 1;
  const x = (i: number) => M.l + (i / n) * (W - M.l - M.r);
  const y = (v: number) => M.t + ((max - v) / (max - min || 1)) * (H - M.t - M.b);
  const cero = y(0);
  const fin = series[0];
  return (
    <figure className="grafico proyeccion">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={resumen}>
        <line x1={M.l} y1={cero} x2={W - M.r} y2={cero} className="eje" />
        <text x={M.l - 4} y={M.t + 8} textAnchor="end" className="txt">{fmtMoneda(max, true)}</text>
        <text x={M.l - 4} y={cero + 3} textAnchor="end" className="txt">$0</text>
        {min < 0 && <text x={M.l - 4} y={H - M.b} textAnchor="end" className="txt">{fmtMoneda(min, true)}</text>}
        {Array.from({ length: n + 1 }, (_, i) => (i % paso === 0 || i === n) && <text key={i} x={x(i)} y={H - 8} textAnchor="middle" className="txt">{etiquetaMes(i)}</text>)}
        {series.map((s, k) => (
          <g key={s.id}>
            <polyline points={s.valores.map((v, i) => `${x(i)},${y(v)}`).join(' ')} fill="none" className={k === 0 ? 'linea-ingresos' : 'linea-costos'} strokeDasharray={s.discontinua ? '7 5' : undefined} />
            {s.valores.map((v, i) => v < 0 && <text key={i} x={x(i)} y={y(v) + 12} textAnchor="middle" className="txt txt-peligro">▼</text>)}
          </g>
        ))}
        {fin && fin.valores.length > 0 && (
          <g>
            <circle cx={x(fin.valores.length - 1)} cy={y(fin.valores[fin.valores.length - 1])} r="5" className="punto" />
            <text x={x(fin.valores.length - 1)} y={y(fin.valores[fin.valores.length - 1]) + 18} textAnchor="end" className="txt txt-fuerte">{fmtMoneda(fin.valores[fin.valores.length - 1], true)}</text>
          </g>
        )}
      </svg>
      <figcaption>
        {series.map((s, k) => <span key={s.id} className="leyenda"><i className={`sw ${k === 0 ? 'ingresos' : 'costos'}${s.discontinua ? ' sw-punteada' : ''}`} /> {s.nombre}{s.discontinua ? ' (punteada)' : ''}</span>)}
      </figcaption>
    </figure>
  );
}
