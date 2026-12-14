/**
 * Dos ingresos: uno fijo y otro variable. Reutiliza calcularDependencia y la tabla de
 * dependencia.ts (no se duplica). Todo es simulación educativa y aproximada.
 */
import {
  PARAMETROS_2026,
  calcularDependencia,
  impuestoCausado,
  regimenPorVentas,
  tramoDe,
  TOPES_RIMPE,
  type ParametrosRenta,
  type RegimenEmpresa,
} from './dependencia';

export type TipoVariable = 'comisiones' | 'independiente';

export interface EntradaDosIngresos {
  sueldoFijo: number;
  /** Hasta 12 meses. Vacío = 0. Se suman solo los meses ingresados (no se proyecta el resto). */
  variableMensual: number[];
  /** 'comisiones' = horas extra/comisiones del mismo empleador (aportan IESS). 'independiente' = honorarios, arriendos, ventas propias (no aportan ese 9,45 %). */
  tipoVariable: TipoVariable;
  cargas?: number;
  gastosAnuales?: number;
  parametros?: ParametrosRenta;
}

export interface ResumenImpuesto {
  ingresoAnual: number;
  aportes: number;
  baseImponible: number;
  tramo: number;
  impuestoCausado: number;
  rebaja: number;
  impuestoNeto: number;
}

export interface ResultadoDosIngresos extends ResumenImpuesto {
  ingresoFijoAnual: number;
  ingresoVariableAnual: number;
  /** Promedio mensual del ingreso variable (sobre los meses ingresados). */
  promedioVariableMensual: number;
  promedioTotalMensual: number;
  mesBajo: number;
  mesAlto: number;
  debeDeclarar: boolean;
  razonDeclarar: string;
  /** Mismo cálculo suponiendo que todos los meses variables fueran como el más bajo. */
  escenarioConservador: ResumenImpuesto;
}

const n0 = (x: unknown): number => {
  const v = typeof x === 'number' ? x : parseFloat(String(x ?? ''));
  return Number.isFinite(v) && v > 0 ? v : 0;
};
const suma = (a: number[]) => a.reduce((s, x) => s + n0(x), 0);

function resumen(
  sueldoFijo: number,
  variableAnual: number,
  tipo: TipoVariable,
  cargas: number,
  gastos: number,
  p: ParametrosRenta,
): ResumenImpuesto {
  const fijo = calcularDependencia({ sueldoMensual: sueldoFijo, cargas, gastosAnuales: gastos, parametros: p });
  // 'comisiones': el variable aporta IESS, equivale a un sueldo promedio mayor.
  // 'independiente': se suma sin descontar aporte.
  const equivalente = tipo === 'comisiones'
    ? calcularDependencia({ sueldoMensual: sueldoFijo + variableAnual / 12, cargas, gastosAnuales: gastos, parametros: p })
    : fijo;
  const base = tipo === 'comisiones' ? equivalente.baseImponible : fijo.baseImponible + variableAnual;
  const imp = tipo === 'comisiones' ? equivalente.impuestoCausado : impuestoCausado(base, p.tabla);
  const rebaja = fijo.rebaja;
  const ingresoAnual = sueldoFijo * 12 + variableAnual;
  return {
    ingresoAnual,
    aportes: ingresoAnual - base,
    baseImponible: base,
    tramo: tramoDe(base, p.tabla),
    impuestoCausado: imp,
    rebaja,
    impuestoNeto: Math.max(0, imp - rebaja),
  };
}

export function calcularDosIngresos(e: EntradaDosIngresos): ResultadoDosIngresos {
  const p = e.parametros ?? PARAMETROS_2026;
  const sueldo = n0(e.sueldoFijo);
  const meses = (e.variableMensual ?? []).slice(0, 12).map(n0);
  const variableAnual = suma(meses);
  const cargas = e.cargas ?? 0;
  const gastos = n0(e.gastosAnuales);
  const base = resumen(sueldo, variableAnual, e.tipoVariable, cargas, gastos, p);
  const totales = meses.length ? meses.map((m) => sueldo + m) : [sueldo];
  const minVar = meses.length ? Math.min(...meses) : 0;
  const cons = resumen(sueldo, minVar * 12, e.tipoVariable, cargas, gastos, p);

  let debe: boolean;
  let razon: string;
  if (e.tipoVariable === 'independiente' && variableAnual > 0) {
    debe = true;
    razon = 'Tienes dos fuentes de ingreso (sueldo y actividad propia): debes declarar tu renta. Confirma en el SRI.';
  } else if (base.baseImponible > p.fraccionBasica.valor) {
    debe = true;
    razon = 'Tu base imponible supera la fracción básica exenta: hay impuesto por pagar.';
  } else {
    debe = false;
    razon = 'Con un solo empleador y base bajo la fracción básica no hay impuesto. Confirma en el SRI si te piden declarar por otro motivo.';
  }

  return {
    ...base,
    ingresoFijoAnual: sueldo * 12,
    ingresoVariableAnual: variableAnual,
    promedioVariableMensual: meses.length ? variableAnual / meses.length : 0,
    promedioTotalMensual: sueldo + (meses.length ? variableAnual / meses.length : 0),
    mesBajo: Math.min(...totales),
    mesAlto: Math.max(...totales),
    debeDeclarar: debe,
    razonDeclarar: razon,
    escenarioConservador: cons,
  };
}

// ---------------- Empresa ----------------

export interface EntradaEmpresaVariable {
  ventasFijasMensuales: number;
  /** Hasta 12 meses; vacío = 0. */
  ventasVariablesMensuales: number[];
  costosFijosMensuales?: number;
  /** Efectivo disponible para calcular meses de colchón. */
  efectivo?: number;
}

export interface ResultadoEmpresaVariable {
  ventasAnuales: number;
  promedioMensual: number;
  regimen: RegimenEmpresa;
  /** Siguiente tope por encima del régimen actual (null en régimen general). */
  proximoTope: number | null;
  proximoTopeNombre: string | null;
  margenAlTope: number | null;
  mesBajo: number;
  mesAlto: number;
  cubreCostosMesBajo: boolean | null;
  /** Lo que falta cada mes bajo para cubrir costos fijos (0 si cubre). */
  deficitMesBajo: number;
  /** Meses que aguanta el efectivo cubriendo ese déficit. null si no aplica o no hay efectivo. */
  mesesColchon: number | null;
}

export function calcularEmpresaVariable(e: EntradaEmpresaVariable): ResultadoEmpresaVariable {
  const fijas = n0(e.ventasFijasMensuales);
  const meses = (e.ventasVariablesMensuales ?? []).slice(0, 12).map(n0);
  const anual = fijas * 12 + suma(meses);
  const r = regimenPorVentas(anual / 12);
  const totales = meses.length ? meses.map((m) => fijas + m) : [fijas];
  const bajo = Math.min(...totales);
  const alto = Math.max(...totales);
  let tope: number | null = null;
  let nombre: string | null = null;
  if (r.regimen === 'RIMPE Negocio Popular') { tope = TOPES_RIMPE.negocioPopular.valor; nombre = 'RIMPE Emprendedor'; }
  else if (r.regimen === 'RIMPE Emprendedor') { tope = TOPES_RIMPE.emprendedor.valor; nombre = 'Régimen general'; }
  const costos = e.costosFijosMensuales === undefined ? null : n0(e.costosFijosMensuales);
  const deficit = costos === null ? 0 : Math.max(0, costos - bajo);
  const ef = e.efectivo === undefined ? null : n0(e.efectivo);
  return {
    ventasAnuales: anual,
    promedioMensual: anual / 12,
    regimen: r.regimen,
    proximoTope: tope,
    proximoTopeNombre: nombre,
    margenAlTope: tope === null ? null : tope - anual,
    mesBajo: bajo,
    mesAlto: alto,
    cubreCostosMesBajo: costos === null ? null : bajo >= costos,
    deficitMesBajo: deficit,
    mesesColchon: deficit > 0 && ef !== null ? ef / deficit : null,
  };
}
