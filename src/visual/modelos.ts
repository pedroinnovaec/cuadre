/**
 * Modelos de los diagramas: reciben el dato del usuario (sueldo o ventas) y devuelven
 * posiciones y cifras ya listas para dibujar. Puros, con pruebas en modelos.test.ts.
 */
import { PARAMETROS_2026, PARAMETROS_POR_DEFECTO, TOPES_RIMPE, calcularDependencia, regimenPorVentas, type RegimenEmpresa } from '../core';
import { alturaBarra, posLineal, posPorZonas } from './escalas';

export const DEMO_SUELDO = 510;
export const DEMO_VENTAS = 1500;
export const DEMO_GASTOS_MES = 150;

const P = PARAMETROS_2026;
/** Tramos (índices en la tabla) que cubre cada nivel de la escalera. */
export const TRAMOS_POR_NIVEL: Record<number, number[]> = { 4: [1], 5: [2, 3], 6: [4, 5], 7: [6, 7, 8, 9] };
const sueldoOdemo = (s: number) => (s > 0 ? s : DEMO_SUELDO);
const ventasOdemo = (v: number) => (v > 0 ? v : DEMO_VENTAS);
/** Sueldo de ejemplo que cae dentro de cada nivel de la escalera (punto medio de su tramo). */
export function demoSueldoNivel(nivel: number): number {
  const tramos = TRAMOS_POR_NIVEL[nivel];
  if (!tramos) return DEMO_SUELDO;
  const t = P.tabla[tramos[0]];
  const hasta = Number.isFinite(t.hasta) ? t.hasta : t.desde * 1.2;
  return Math.round((((t.desde + hasta) / 2) / (12 * (1 - P.aportePersonal.valor))) / 10) * 10;
}
export const esDemo = (dato: number) => !(dato > 0);

/* ───────── Dependencia 1: base frente al límite ───────── */
export interface ModeloLimite {
  sueldo: number; base: number; limite: number; techo: number;
  /** 0..1 de la base en la escala; 0..1 del límite. */
  posBase: number; posLimite: number; bajo: boolean; falta: number;
}
export function modeloLimite(sueldoMes: number): ModeloLimite {
  const r = calcularDependencia({ sueldoMensual: sueldoOdemo(sueldoMes) });
  const limite = P.fraccionBasica.valor;
  const techo = Math.max(limite * 1.6, r.baseImponible * 1.1);
  return { sueldo: r.sueldo, base: r.baseImponible, limite, techo, posBase: posLineal(r.baseImponible, techo), posLimite: posLineal(limite, techo), bajo: r.baseImponible <= limite, falta: limite - r.baseImponible };
}

/* ───────── Dependencia 2: cargas y tope de gastos ───────── */
export interface ModeloCargas {
  cargas: number; personas: boolean[]; tope: number; gastosAnual: number; usados: number; posGasto: number; margen: number; excede: boolean;
}
export function modeloCargas(cargas: number, gastosMes: number): ModeloCargas {
  const c = Math.min(5, Math.max(0, Math.trunc(Number.isFinite(cargas) ? cargas : 0)));
  const g = (gastosMes > 0 ? gastosMes : DEMO_GASTOS_MES) * 12;
  const r = calcularDependencia({ sueldoMensual: DEMO_SUELDO, cargas: c, gastosAnuales: g });
  const techo = Math.max(r.topeGastos, g) * 1.15;
  return { cargas: c, personas: Array.from({ length: 5 }, (_, i) => i < c), tope: r.topeGastos, gastosAnual: g, usados: r.gastosUsados, posGasto: posLineal(g, techo), margen: r.margenTope, excede: g > r.topeGastos };
}
export const posTope = (m: ModeloCargas) => posLineal(m.tope, Math.max(m.tope, m.gastosAnual) * 1.15);

/* ───────── Dependencia 3: flujo del sueldo ───────── */
export interface ModeloFlujo { sueldo: number; iess: number; liquido: number; decimo3: number; decimo4: number; fondo: number; monedas3: number; monedas4: number; monedasFondo: number }
export function modeloFlujo(sueldoMes: number): ModeloFlujo {
  const r = calcularDependencia({ sueldoMensual: sueldoOdemo(sueldoMes) });
  const monedas = (x: number, base: number) => Math.max(1, Math.min(6, Math.round((x / base) * 3)));
  return {
    sueldo: r.sueldo, iess: r.aporteMensual, liquido: r.liquidoMensual, decimo3: r.decimoTercero, decimo4: r.decimoCuarto, fondo: r.fondoReservaMensual,
    monedas3: monedas(r.decimoTercero, r.sueldo), monedas4: monedas(r.decimoCuarto, r.sueldo), monedasFondo: monedas(r.fondoReservaMensual, r.sueldo),
  };
}

/* ───────── Dependencia 4-7: escalera de tramos ───────── */
export interface PeldanoEscalera { indice: number; tasa: number; desde: number; hasta: number; altura: number; delNivel: boolean; aqui: boolean }
export interface ModeloEscalera { peldanos: PeldanoEscalera[]; tramoUsuario: number; base: number; impuesto: number; tasaUsuario: number; nivelUsuario: number; enEsteNivel: boolean }
export function modeloEscalera(nivel: number, sueldoMes: number, altoMax = 100): ModeloEscalera {
  const r = calcularDependencia({ sueldoMensual: sueldoMes > 0 ? sueldoMes : demoSueldoNivel(nivel) });
  const tabla = P.tabla.slice(1); // los tramos con tasa; el 0 es el exento
  const maxTasa = Math.max(...tabla.map((t) => t.tasa));
  const delNivel = TRAMOS_POR_NIVEL[nivel] ?? [];
  const peldanos = tabla.map((t, k) => ({
    indice: k + 1, tasa: t.tasa, desde: t.desde, hasta: t.hasta,
    altura: alturaBarra(t.tasa, maxTasa, altoMax), delNivel: delNivel.includes(k + 1), aqui: r.tramo === k + 1,
  }));
  return { peldanos, tramoUsuario: r.tramo, base: r.baseImponible, impuesto: r.impuestoCausado, tasaUsuario: P.tabla[r.tramo].tasa, nivelUsuario: r.nivel, enEsteNivel: delNivel.includes(r.tramo) };
}

/* ───────── Empresa 1: costo, ganancia e IVA ───────── */
export interface ModeloPrecio { ventas: number; costo: number; margen: number; iva: number; total: number; pctCosto: number; pctMargen: number; pctIva: number }
export function modeloPrecio(ventasMes: number, costoPct = 0.6, tasaIva = PARAMETROS_POR_DEFECTO.tasaIva): ModeloPrecio {
  const v = ventasOdemo(ventasMes);
  const costo = v * costoPct; const margen = v - costo; const iva = v * tasaIva; const total = v + iva;
  return { ventas: v, costo, margen, iva, total, pctCosto: costo / total, pctMargen: margen / total, pctIva: iva / total };
}

/* ───────── Empresa 2: plazos de caja ───────── */
export interface ModeloPlazos { diasPago: number; diasInventario: number; diasCobro: number; brecha: number; capital: number; posPago: number; posVenta: number; posCobro: number; techo: number }
export function modeloPlazos(ventasMes: number, diasPago = 30, diasInventario = 45, diasCobro = 15, costoPct = 0.6): ModeloPlazos {
  const v = ventasOdemo(ventasMes);
  const brecha = Math.max(0, diasInventario + diasCobro - diasPago);
  const techo = Math.max(diasPago, diasInventario + diasCobro, 1);
  return { diasPago, diasInventario, diasCobro, brecha, capital: (v * costoPct * brecha) / 30, posPago: posLineal(diasPago, techo), posVenta: posLineal(diasInventario, techo), posCobro: posLineal(diasInventario + diasCobro, techo), techo };
}

/* ───────── Empresa 3: equilibrio ───────── */
export const COSTOS_FIJOS_DEMO = 480;
export const MARGEN_CONTRIBUCION_DEMO = 0.4;
export interface ModeloEquilibrio { ventas: number; equilibrio: number; fijos: number; posVentas: number; posEquilibrio: number; techo: number; gana: boolean; resultado: number }
export function modeloEquilibrio(ventasMes: number, fijos = COSTOS_FIJOS_DEMO, margen = MARGEN_CONTRIBUCION_DEMO): ModeloEquilibrio {
  const v = ventasOdemo(ventasMes);
  const eq = fijos / margen;
  const techo = Math.max(eq, v) * 1.4;
  return { ventas: v, equilibrio: eq, fijos, posVentas: posLineal(v, techo), posEquilibrio: posLineal(eq, techo), techo, gana: v >= eq, resultado: v * margen - fijos };
}

/* ───────── Empresa 4: escala RIMPE ───────── */
export interface ModeloRegimen { anual: number; regimen: RegimenEmpresa; pos: number; posCortes: [number, number]; indice: 0 | 1 | 2 }
export const ZONAS_RIMPE = [0.28, 0.44, 0.28];
export function modeloRegimen(ventasMes: number): ModeloRegimen {
  const r = regimenPorVentas(ventasOdemo(ventasMes));
  const c = [TOPES_RIMPE.negocioPopular.valor, TOPES_RIMPE.emprendedor.valor];
  const indice = r.regimen === 'RIMPE Negocio Popular' ? 0 : r.regimen === 'RIMPE Emprendedor' ? 1 : 2;
  return { anual: r.ventasAnuales, regimen: r.regimen, pos: posPorZonas(r.ventasAnuales, c, ZONAS_RIMPE, c[1] * 2), posCortes: [ZONAS_RIMPE[0], ZONAS_RIMPE[0] + ZONAS_RIMPE[1]], indice };
}

/* ───────── Empresa 5: interés compuesto ───────── */
export interface PuntoCrecimiento { anio: number; compuesto: number; simple: number }
export interface ModeloInteres { capital: number; tasa: number; anios: number; serie: PuntoCrecimiento[]; final: number; finalSimple: number; ganancia: number }
export function serieCompuesta(capital: number, tasa: number, anios: number): PuntoCrecimiento[] {
  const c = Math.max(0, Number.isFinite(capital) ? capital : 0);
  return Array.from({ length: anios + 1 }, (_, a) => ({ anio: a, compuesto: c * (1 + tasa) ** a, simple: c * (1 + tasa * a) }));
}
export function modeloInteres(ventasMes: number, tasa = 0.12, anios = 10): ModeloInteres {
  const capital = ventasOdemo(ventasMes);
  const serie = serieCompuesta(capital, tasa, anios);
  const u = serie[serie.length - 1];
  return { capital, tasa, anios, serie, final: u.compuesto, finalSimple: u.simple, ganancia: u.compuesto - capital };
}

/* ───────── Empresa 6: flujos y VAN ───────── */
export function van(inversion: number, flujos: number[], tasa: number): number {
  return flujos.reduce((a, f, i) => a + f / (1 + tasa) ** (i + 1), -inversion);
}
export interface BarraFlujo { anio: number; valor: number; alto: number }
export interface ModeloVan { inversion: number; flujos: number[]; tasa: number; van: number; positivo: boolean; barras: BarraFlujo[] }
export function modeloVan(ventasMes: number, tasa = 0.1, anios = 4, altoMax = 70): ModeloVan {
  const v = ventasOdemo(ventasMes);
  const inversion = v * 3;
  const flujos = Array.from({ length: anios }, () => v * 1.2);
  const max = Math.max(inversion, ...flujos);
  const barras = [{ anio: 0, valor: -inversion }, ...flujos.map((f, i) => ({ anio: i + 1, valor: f }))].map((b) => ({ ...b, alto: alturaBarra(Math.abs(b.valor), max, altoMax) }));
  const valor = van(inversion, flujos, tasa);
  return { inversion, flujos, tasa, van: valor, positivo: valor > 0, barras };
}

/* ───────── Empresa 7: etapas hacia la SAS ───────── */
export const ETAPAS_SAS = ['RUC', 'RIMPE', 'Libros', 'SAS'] as const;
/** Etapa (0 a 3) sugerida por las ventas del año: es una guía, no una obligación. */
export function etapaSas(ventasMes: number): number {
  const r = regimenPorVentas(ventasOdemo(ventasMes));
  if (r.regimen === 'RIMPE Negocio Popular') return 1;
  if (r.regimen === 'RIMPE Emprendedor') return 2;
  return 3;
}

