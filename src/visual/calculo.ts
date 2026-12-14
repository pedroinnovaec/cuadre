/**
 * Paso 3 de «Del sobre al número»: la cuenta de cada nivel con el dato del usuario (o de ejemplo).
 * Devuelve piezas para dibujar grande ("510 × 9,45 % = 48,20") sin palabras: solo cifras y signos.
 */
import { PARAMETROS_2026, calcularDependencia } from '../core';
import type { RutaId } from '../brand/nivelIconos';
import { ETAPAS_SAS, DEMO_SUELDO, esDemo, etapaSas, modeloCargas, modeloEscalera, modeloInteres, modeloLimite, modeloPlazos, modeloPrecio, modeloRegimen, modeloVan, modeloEquilibrio, modeloFlujo, DEMO_VENTAS } from './modelos';

export interface Pieza { t: string; tipo: 'n' | 'o'; sup?: string }
export interface Calculo { piezas: Pieza[]; resultado: string; demo: boolean; /** Lectura para lector de pantalla. */ lectura: string }
export interface DatosCalculo { sueldo: number; ventas: number; cargas: number; gastosMes: number; papeles: Record<string, boolean> }

const nf0 = new Intl.NumberFormat('es-EC', { maximumFractionDigits: 0, useGrouping: true });
const nf2 = new Intl.NumberFormat('es-EC', { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: true });
/** Cifra de dinero: sin decimales si es entera o pasa de 1.000; con dos si no. */
export const cifra = (n: number): string => {
  const v = Number.isFinite(n) ? n : 0;
  const r = Math.round(v * 100) / 100;
  return '$' + (Number.isInteger(r) || Math.abs(r) >= 1000 ? nf0.format(Math.round(r)) : nf2.format(r));
};
const pct = (x: number) => `${new Intl.NumberFormat('es-EC', { maximumFractionDigits: 2 }).format(x * 100)} %`;
const n = (t: string, sup?: string): Pieza => ({ t, tipo: 'n', sup });
const o = (t: string): Pieza => ({ t, tipo: 'o' });
const LECTURA: Record<string, string> = { '×': 'por', '−': 'menos', '+': 'más', '÷': 'entre', '≤': 'menor o igual que', '<': 'menor que', '→': 'lleva a', '=': 'igual a' };
const armar = (piezas: Pieza[], resultado: string, demo: boolean): Calculo => ({
  piezas, resultado, demo,
  lectura: [...piezas.map((p) => (p.tipo === 'o' ? LECTURA[p.t] ?? p.t : p.t + (p.sup ? ` a la ${p.sup}` : ''))), 'igual a', resultado].join(' '),
});

export function calculoNivel(ruta: RutaId, numero: number, d: DatosCalculo): Calculo {
  if (ruta === 'dependencia') {
    const demo = esDemo(d.sueldo);
    const s = demo ? DEMO_SUELDO : d.sueldo;
    const r = calcularDependencia({ sueldoMensual: s });
    switch (numero) {
      case 0: return armar([n(cifra(s)), o('×'), n(pct(PARAMETROS_2026.aportePersonal.valor))], cifra(r.aporteMensual), demo);
      case 1: {
        const m = modeloLimite(d.sueldo);
        return m.bajo ? armar([n(cifra(m.limite)), o('−'), n(cifra(m.base))], cifra(m.falta), demo) : armar([n(cifra(m.base)), o('−'), n(cifra(m.limite))], cifra(-m.falta), demo);
      }
      case 2: {
        const dm = esDemo(d.gastosMes) || (d.cargas === 0 && d.gastosMes === 0);
        const m = modeloCargas(d.cargas === 0 && d.gastosMes === 0 ? 2 : d.cargas, d.gastosMes);
        return m.excede ? armar([n(cifra(m.gastosAnual)), o('−'), n(cifra(m.tope))], cifra(m.gastosAnual - m.tope), dm) : armar([n(cifra(m.tope)), o('−'), n(cifra(m.gastosAnual))], cifra(m.margen), dm);
      }
      case 3: { const m = modeloFlujo(d.sueldo); const iess = Math.round(m.iess * 100) / 100; return armar([n(cifra(m.sueldo)), o('−'), n(cifra(iess))], cifra(m.sueldo - iess), demo); }
      default: {
        const m = modeloEscalera(numero, d.sueldo);
        const dm = esDemo(d.sueldo);
        const t = PARAMETROS_2026.tabla[m.tramoUsuario];
        if (m.tramoUsuario === 0) return armar([n(cifra(m.base)), o('≤'), n(cifra(t.hasta))], cifra(0), dm);
        const pz = [n(cifra(m.base - t.desde)), o('×'), n(pct(t.tasa))];
        if (t.impuestoBase > 0) pz.push(o('+'), n(cifra(t.impuestoBase)));
        return armar(pz, cifra(m.impuesto), dm);
      }
    }
  }
  const demo = esDemo(d.ventas);
  const v = demo ? DEMO_VENTAS : d.ventas;
  switch (numero) {
    case 0: { const a = d.papeles.ruc ? 1 : 0, b = d.papeles.patente ? 1 : 0; return armar([n(String(a)), o('+'), n(String(b))], `${a + b}/2`, false); }
    case 1: { const m = modeloPrecio(d.ventas); return armar([n(cifra(m.ventas)), o('−'), n(cifra(m.costo))], cifra(m.margen), demo); }
    case 2: { const m = modeloPlazos(d.ventas); return armar([n(cifra(v * 0.6)), o('×'), n(String(m.brecha)), o('÷'), n('30')], cifra(m.capital), demo); }
    case 3: { const m = modeloEquilibrio(d.ventas); return armar([n(cifra(m.fijos)), o('÷'), n(pct(m.fijos / m.equilibrio))], cifra(m.equilibrio), demo); }
    case 4: { const m = modeloRegimen(d.ventas); return armar([n(cifra(v)), o('×'), n('12')], cifra(m.anual), demo); }
    case 5: { const m = modeloInteres(d.ventas); return armar([n(cifra(m.capital)), o('×'), n(new Intl.NumberFormat('es-EC').format(1 + m.tasa), String(m.anios))], cifra(m.final), demo); }
    case 6: { const m = modeloVan(d.ventas); return armar([n('−' + cifra(m.inversion)), o('+'), n(cifra(m.van + m.inversion))], cifra(m.van), demo); }
    default: { const e = etapaSas(d.ventas); const m = modeloRegimen(d.ventas); return armar([n(cifra(m.anual)), o('→'), n(ETAPAS_SAS[e])], `${e + 1}/4`, demo); }
  }
}
