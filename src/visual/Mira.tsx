import { useId, type ReactNode } from 'react';
import type { RutaId } from '../brand/nivelIconos';

/**
 * Paso 1 de «Del sobre al número»: una ilustración propia por nivel (16), simple y con la paleta del nivel.
 * Lienzo 240 × 120. Los colores salen de las variables --n-* (acento, fondo, texto) y de --ambar / --tinta.
 */
const Billete = ({ x, y, r = 0, w = 58, h = 30 }: { x: number; y: number; r?: number; w?: number; h?: number }) => (
  <g transform={`rotate(${r} ${x + w / 2} ${y + h / 2})`}>
    <rect x={x} y={y} width={w} height={h} rx="5" className="il-papel" />
    <circle cx={x + w / 2} cy={y + h / 2} r={h * 0.28} className="il-acento" />
    <path d={`M${x + 7} ${y + 8}h9M${x + w - 16} ${y + h - 8}h9`} className="il-linea il-fino" />
  </g>
);
const Moneda = ({ x, y, r = 12 }: { x: number; y: number; r?: number }) => (
  <g><circle cx={x} cy={y} r={r} className="il-moneda" /><circle cx={x} cy={y} r={r * 0.58} className="il-linea il-fino" /></g>
);
const Pila = ({ x, y, n, w = 44 }: { x: number; y: number; n: number; w?: number }) => (
  <g>{Array.from({ length: n }, (_, i) => <g key={i}><rect x={x - w / 2} y={y - (i + 1) * 9} width={w} height="12" rx="6" className="il-moneda" /></g>)}</g>
);
const Persona = ({ x, y, s = 1, cls = 'il-acento' }: { x: number; y: number; s?: number; cls?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cy="-52" r="12" className={cls} />
    <path d="M-20 0v-16a20 20 0 0 1 40 0v16z" className={cls} />
  </g>
);
const Suelo = () => <path d="M10 104h220" className="il-linea il-suelo" />;

const ESCENAS: Record<RutaId, { titulo: string; dibujo: ReactNode }[]> = {
  dependencia: [
    { titulo: 'Un rol de pagos visto con lupa', dibujo: (<>
      <rect x="62" y="10" width="76" height="94" rx="8" className="il-papel" />
      <path d="M76 30h48M76 46h48M76 62h30" className="il-linea" />
      <circle cx="82" cy="82" r="6" className="il-acento" />
      <circle cx="158" cy="62" r="24" className="il-suave" /><path d="M176 80l22 22" className="il-linea il-grueso" />
      <path d="M146 62h24M158 50v24" className="il-linea il-fino" />
    </>) },
    { titulo: 'Un sobre con billete y una raya de límite', dibujo: (<>
      <Billete x={34} y={26} r={-8} />
      <rect x="26" y="48" width="92" height="56" rx="8" className="il-suave" /><path d="M26 52l46 30 46-30" className="il-linea" />
      <path d="M172 12v92" className="il-linea il-punteado" /><path d="M172 14h30l-8 12 8 12h-30" className="il-acento" />
      <Moneda x={150} y={92} r={10} /><Moneda x={196} y={92} r={10} />
    </>) },
    { titulo: 'Una familia: dos adultos y una niña', dibujo: (<>
      <Suelo /><Persona x={66} y={104} s={1.15} /><Persona x={118} y={104} s={1.15} cls="il-suave" /><Persona x={170} y={104} s={0.8} cls="il-moneda" />
      <path d="M196 30c-6-10-20-2-10 10l10 10 10-10c10-12-4-20-10-10z" className="il-acento" />
    </>) },
    { titulo: 'Un sobre, una moneda y un regalo', dibujo: (<>
      <Suelo />
      <rect x="22" y="56" width="80" height="48" rx="8" className="il-suave" /><path d="M22 60l40 26 40-26" className="il-linea" />
      <Pila x={128} y={104} n={3} w={36} />
      <rect x="160" y="62" width="50" height="42" rx="4" className="il-acento" /><path d="M185 62v42M160 80h50" className="il-linea" />
      <path d="M185 62c-14-18-26-4-14 0M185 62c14-18 26-4 14 0" className="il-linea" />
    </>) },
    { titulo: 'Billetes que cruzan una barrera', dibujo: (<>
      <Suelo /><Billete x={22} y={74} /><Billete x={30} y={58} r={4} /><Billete x={24} y={42} r={-3} />
      <path d="M118 16v88" className="il-linea il-punteado" /><path d="M118 18h26l-7 11 7 11h-26" className="il-acento" />
      <path d="M92 76h60m-12-12l12 12-12 12" className="il-linea il-grueso" />
      <Billete x={166} y={72} r={3} w={50} h={26} />
    </>) },
    { titulo: 'Una escalera de tres peldaños con una moneda', dibujo: (<>
      <Suelo />
      <rect x="40" y="76" width="50" height="28" className="il-suave" /><rect x="90" y="52" width="50" height="52" className="il-acento" /><rect x="140" y="28" width="50" height="76" className="il-suave" />
      <Moneda x={165} y={14} r={11} />
    </>) },
    { titulo: 'Una escalera alta con una bolsa de dinero', dibujo: (<>
      <Suelo />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={20 + i * 34} y={92 - i * 18} width="34" height={12 + i * 18} className={i % 2 ? 'il-acento' : 'il-suave'} />)}
      <path d="M170 22c-14 0-22 12-22 22s10 12 22 12 22-2 22-12-8-22-22-22z" className="il-moneda" /><path d="M160 20l10 8 10-8" className="il-linea" /><path d="M170 32v18" className="il-linea il-fino" />
    </>) },
    { titulo: 'Una persona con corbata, un documento y una calculadora', dibujo: (<>
      <Suelo /><Persona x={60} y={104} s={1.3} /><path d="M60 66l-6 8 6 18 6-18z" className="il-moneda" />
      <rect x="112" y="22" width="52" height="82" rx="6" className="il-papel" /><path d="M122 38h32M122 52h32" className="il-linea" />
      <rect x="168" y="50" width="48" height="54" rx="7" className="il-suave" /><rect x="175" y="57" width="34" height="12" rx="3" className="il-papel" />
      {[0, 1, 2].map((i) => [0, 1, 2].map((k) => <circle key={`${i}${k}`} cx={178 + i * 14} cy={80 + k * 8} r="3" className="il-acento" />))}
    </>) },
  ],
  empresa: [
    { titulo: 'Dos documentos: uno con sello y otro con visto', dibujo: (<>
      <rect x="30" y="12" width="76" height="92" rx="8" className="il-papel" /><path d="M42 32h52M42 46h52M42 60h30" className="il-linea" /><circle cx="84" cy="84" r="14" className="il-acento" /><path d="M77 84l5 5 9-10" className="il-linea il-claro" />
      <rect x="130" y="22" width="76" height="82" rx="8" className="il-suave" /><path d="M142 42h52M142 56h40" className="il-linea" /><circle cx="168" cy="82" r="10" className="il-moneda" />
    </>) },
    { titulo: 'Una etiqueta de precio, una caja y una moneda', dibujo: (<>
      <Suelo />
      <path d="M30 40l38-26 38 26v58H30z" className="il-suave" /><path d="M30 40l38 22 38-22M68 62v36" className="il-linea" />
      <g transform="rotate(14 160 60)"><path d="M122 32h56l24 28-24 28h-56z" className="il-acento" /><circle cx="134" cy="60" r="5" className="il-papel" /><text x="168" y="70" textAnchor="middle" className="il-texto">$</text></g>
      <Moneda x={106} y={94} r={10} />
    </>) },
    { titulo: 'Un camión con cajas y un calendario', dibujo: (<>
      <Suelo />
      <rect x="14" y="34" width="104" height="58" rx="6" className="il-suave" /><path d="M118 52h34l22 22v18h-56z" className="il-acento" /><path d="M130 58h20l12 14h-32z" className="il-papel" />
      <rect x="28" y="48" width="30" height="30" className="il-moneda" /><rect x="64" y="56" width="26" height="22" className="il-papel" />
      <circle cx="48" cy="96" r="12" className="il-papel" /><circle cx="148" cy="96" r="12" className="il-papel" />
      <rect x="182" y="14" width="44" height="44" rx="6" className="il-papel" /><path d="M182 28h44" className="il-linea" /><path d="M192 38h8M206 38h8M192 48h8" className="il-linea il-fino" />
    </>) },
    { titulo: 'Una balanza con una caja y monedas en equilibrio', dibujo: (<>
      <Suelo /><path d="M120 104V28M100 104h40" className="il-linea il-grueso" /><path d="M52 34h136" className="il-linea il-grueso" /><circle cx="120" cy="28" r="7" className="il-acento" />
      <path d="M52 34l-22 40h44zM188 34l-22 40h44z" className="il-linea il-fino" /><path d="M28 74h48l-6 10H34zM164 74h48l-6 10h-36z" className="il-acento" />
      <rect x="38" y="52" width="26" height="22" className="il-papel" /><Pila x={188} y={74} n={2} w={30} />
    </>) },
    { titulo: 'Una tienda con toldo y puerta', dibujo: (<>
      <Suelo /><rect x="42" y="50" width="156" height="54" className="il-suave" />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${34 + i * 28} 24h28l-4 28a14 14 0 0 1-28 0z`} className={i % 2 ? 'il-papel' : 'il-acento'} />)}
      <rect x="104" y="66" width="32" height="38" rx="4" className="il-papel" /><rect x="52" y="64" width="40" height="26" rx="4" className="il-papel" /><rect x="148" y="64" width="40" height="26" rx="4" className="il-papel" />
    </>) },
    { titulo: 'Tres torres de monedas que crecen', dibujo: (<>
      <Suelo /><Pila x={50} y={104} n={2} /><Pila x={110} y={104} n={4} /><Pila x={170} y={104} n={7} />
      <path d="M40 54c40 6 70-12 112-40m-16-2l18-2-4 18" className="il-linea il-grueso il-claro-n" />
    </>) },
    { titulo: 'Un brote que crece en una maceta con una moneda', dibujo: (<>
      <Suelo /><path d="M86 70h68l-8 34H94z" className="il-acento" /><path d="M120 70V38" className="il-linea il-grueso" />
      <path d="M120 52c-24 2-34-10-34-24 22 0 34 8 34 24zM120 44c22 0 34-10 34-26-22 2-34 10-34 26z" className="il-suave" />
      <Moneda x={190} y={34} r={14} /><Moneda x={50} y={86} r={10} />
    </>) },
    { titulo: 'Un edificio de oficinas con bandera', dibujo: (<>
      <Suelo /><rect x="74" y="26" width="92" height="78" className="il-suave" />
      {[0, 1, 2].map((i) => [0, 1, 2].map((k) => <rect key={`${i}${k}`} x={86 + i * 28} y={38 + k * 20} width="16" height="12" className="il-papel" />))}
      <rect x="108" y="84" width="24" height="20" className="il-acento" /><path d="M120 26V8" className="il-linea" /><path d="M120 8h26l-6 8 6 8h-26" className="il-acento" />
      <rect x="22" y="62" width="44" height="42" className="il-papel" /><rect x="176" y="70" width="42" height="34" className="il-papel" />
    </>) },
  ],
};

export const TITULOS_MIRA = ESCENAS;

/** Ilustración «Mira» del nivel: SVG con título accesible. */
export function Mira({ ruta, numero }: { ruta: RutaId; numero: number }) {
  const uid = useId().replace(/:/g, '');
  const e = ESCENAS[ruta][numero];
  return (
    <svg className="mira" viewBox="0 0 240 120" role="img" aria-labelledby={`${uid}t`} focusable="false">
      <title id={`${uid}t`}>{e.titulo}</title>
      {e.dibujo}
    </svg>
  );
}
