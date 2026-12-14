/**
 * Cálculos para la ruta "Relación de dependencia" y regímenes de empresa propia.
 * Cifras 2026 con fuente y marca de verificación. Todas son EDITABLES: pasa tus propios
 * parámetros si cambian. "verificado" = confirmado en prensa/fuentes citadas, NO en documento oficial.
 */
export interface Parametro { valor: number; fuente: string; verificado: boolean }

export interface ParametrosRenta {
  fraccionBasica: Parametro;
  aportePersonal: Parametro;
  aportePatronal: Parametro;
  sbu: Parametro;
  canasta: Parametro;
  rebajaPct: Parametro;
  /** Canastas del tope de gastos según cargas (0 a 5 o más). */
  canastasPorCargas: number[];
  tabla: TramoRenta[];
}

export interface TramoRenta { desde: number; hasta: number; impuestoBase: number; tasa: number }

export const TABLA_RENTA_2026: TramoRenta[] = [
  { desde: 0, hasta: 12208, impuestoBase: 0, tasa: 0 },
  { desde: 12208, hasta: 15549, impuestoBase: 0, tasa: 0.05 },
  { desde: 15549, hasta: 20188, impuestoBase: 167, tasa: 0.1 },
  { desde: 20188, hasta: 26700, impuestoBase: 631, tasa: 0.12 },
  { desde: 26700, hasta: 35136, impuestoBase: 1412, tasa: 0.15 },
  { desde: 35136, hasta: 46575, impuestoBase: 2678, tasa: 0.2 },
  { desde: 46575, hasta: 62005, impuestoBase: 4965, tasa: 0.25 },
  { desde: 62005, hasta: 82679, impuestoBase: 8823, tasa: 0.3 },
  { desde: 82679, hasta: 109956, impuestoBase: 15025, tasa: 0.35 },
  { desde: 109956, hasta: Infinity, impuestoBase: 24572, tasa: 0.37 },
];

export const PARAMETROS_2026: ParametrosRenta = {
  fraccionBasica: { valor: 12208, fuente: 'Lexis Noticias y NMS Law (tabla SRI 2026)', verificado: true },
  aportePersonal: { valor: 0.0945, fuente: 'Primicias y El Universo (2026)', verificado: true },
  aportePatronal: { valor: 0.1115, fuente: 'El Universo (2025-12-26)', verificado: true },
  sbu: { valor: 482, fuente: 'SBU 2026 USD 482; 2027 USD 500 (Decreto Ejecutivo 538, Primicias)', verificado: true },
  canasta: { valor: 821.8, fuente: 'Crónica y Factuplan (canasta enero 2026)', verificado: true },
  rebajaPct: { valor: 0.18, fuente: 'Primicias y Crónica (2026)', verificado: true },
  canastasPorCargas: [7, 9, 11, 14, 17, 20],
  tabla: TABLA_RENTA_2026,
};

const num = (x: unknown): number => {
  const n = typeof x === 'number' ? x : parseFloat(String(x ?? ''));
  return Number.isFinite(n) && n > 0 ? n : 0;
};

/** Índice del tramo donde cae una base imponible (0 = exento). */
export function tramoDe(base: number, tabla: TramoRenta[] = TABLA_RENTA_2026): number {
  let k = 0;
  tabla.forEach((t, i) => { if (base > t.desde) k = i; });
  return k;
}

/** Impuesto causado (antes de rebajas) según la tabla progresiva. */
export function impuestoCausado(base: number, tabla: TramoRenta[] = TABLA_RENTA_2026): number {
  const b = num(base);
  const t = tabla[tramoDe(b, tabla)];
  return b <= tabla[0].hasta ? 0 : t.impuestoBase + (b - t.desde) * t.tasa;
}

/** Nivel de la ruta de dependencia (0 es el vocabulario; aquí 1 a 7). */
export function nivelDependencia(tramo: number, cargas: number): number {
  if (tramo === 0) return cargas > 0 ? 2 : 1;
  if (tramo === 1) return 4;
  if (tramo <= 3) return 5;
  if (tramo <= 5) return 6;
  return 7;
}

export interface EntradaDependencia {
  sueldoMensual: number;
  cargas?: number;
  gastosAnuales?: number;
  parametros?: ParametrosRenta;
}

export interface ResultadoDependencia {
  sueldo: number;
  aporteMensual: number;
  liquidoMensual: number;
  ingresoAnual: number;
  /** Simplificación didáctica: sueldo × 12 menos aporte personal. Sin utilidades ni otros ingresos. */
  baseImponible: number;
  faltaParaBase: number;
  /** Sueldo mensual aproximado a partir del cual la base supera la fracción básica. */
  sueldoUmbral: number;
  tramo: number;
  nivel: number;
  impuestoCausado: number;
  decimoTercero: number;
  decimoCuarto: number;
  fondoReservaMensual: number;
  aportePatronalMensual: number;
  costoEmpleadorMensual: number;
  topeGastos: number;
  gastosUsados: number;
  rebaja: number;
  impuestoNeto: number;
  /** Cuánto más podrías gastar sin pasar el tope. */
  margenTope: number;
}

export function calcularDependencia(e: EntradaDependencia): ResultadoDependencia {
  const p = e.parametros ?? PARAMETROS_2026;
  const sueldo = num(e.sueldoMensual);
  const cargas = Math.min(5, Math.max(0, Math.trunc(num(e.cargas))));
  const gastos = num(e.gastosAnuales);
  const aporte = sueldo * p.aportePersonal.valor;
  const ingresoAnual = sueldo * 12;
  const base = ingresoAnual - aporte * 12;
  const tramo = tramoDe(base, p.tabla);
  const imp = impuestoCausado(base, p.tabla);
  const tope = p.canastasPorCargas[cargas] * num(p.canasta.valor);
  const usados = Math.min(gastos, tope);
  const rebaja = usados * p.rebajaPct.valor;
  return {
    sueldo,
    aporteMensual: aporte,
    liquidoMensual: sueldo - aporte,
    ingresoAnual,
    baseImponible: base,
    faltaParaBase: p.fraccionBasica.valor - base,
    sueldoUmbral: p.fraccionBasica.valor / (12 * (1 - p.aportePersonal.valor)),
    tramo,
    nivel: nivelDependencia(tramo, cargas),
    impuestoCausado: imp,
    decimoTercero: ingresoAnual / 12,
    decimoCuarto: p.sbu.valor,
    fondoReservaMensual: sueldo / 12,
    aportePatronalMensual: sueldo * p.aportePatronal.valor,
    costoEmpleadorMensual: sueldo * (1 + p.aportePatronal.valor),
    topeGastos: tope,
    gastosUsados: usados,
    rebaja,
    impuestoNeto: Math.max(0, imp - rebaja),
    margenTope: Math.max(0, tope - gastos),
  };
}

export type RegimenEmpresa = 'RIMPE Negocio Popular' | 'RIMPE Emprendedor' | 'Régimen general';

export const TOPES_RIMPE = {
  negocioPopular: { valor: 20000, fuente: 'Lexis Noticias, 6 jul. 2026', verificado: true } as Parametro,
  emprendedor: { valor: 300000, fuente: 'Lexis Noticias, 6 jul. 2026', verificado: true } as Parametro,
};

export function regimenPorVentas(ventasMensuales: number) {
  const anual = num(ventasMensuales) * 12;
  const regimen: RegimenEmpresa =
    anual <= TOPES_RIMPE.negocioPopular.valor ? 'RIMPE Negocio Popular'
    : anual <= TOPES_RIMPE.emprendedor.valor ? 'RIMPE Emprendedor' : 'Régimen general';
  return {
    ventasAnuales: anual,
    regimen,
    faltaNegocioPopular: TOPES_RIMPE.negocioPopular.valor - anual,
    faltaEmprendedor: TOPES_RIMPE.emprendedor.valor - anual,
  };
}
