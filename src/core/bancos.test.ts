import { describe, it, expect } from 'vitest';
import { cuotaFrancesa, tablaAmortizacion, costoTotalIntereses, teaAMensual, mensualATea, compararOfertas, relacionCuotaIngreso } from './bancos';
import { ENTIDADES } from '../content/ecuador/bancos';

describe('bancos', () => {
  it('TEA a mensual y de vuelta', () => {
    expect(teaAMensual(0.2205)).toBeCloseTo(0.016744, 6);
    expect(mensualATea(teaAMensual(0.2205))).toBeCloseTo(0.2205, 10);
  });
  it('cuota de USD 5.000 al 22,05 % a 24 meses', () => {
    expect(cuotaFrancesa(5000, 0.2205, 24)).toBeCloseTo(254.70, 2);
    expect(costoTotalIntereses(5000, 0.2205, 24)).toBeCloseTo(1112.92, 2);
  });
  it('tasa 0 reparte parejo; entradas inválidas dan 0', () => {
    expect(cuotaFrancesa(1200, 0, 12)).toBe(100);
    expect(cuotaFrancesa(0, 0.2, 12)).toBe(0);
    expect(cuotaFrancesa(1000, 0.2, 0)).toBe(0);
  });
  it('tabla: primer interés a mano y saldo final 0', () => {
    const t = tablaAmortizacion(5000, 0.2205, 24);
    expect(t).toHaveLength(24);
    expect(t[0].interes).toBeCloseTo(5000 * 0.016744, 1);
    expect(t[23].saldo).toBe(0);
    expect(t.reduce((s, f) => s + f.capital, 0)).toBeCloseTo(5000, 6);
    expect(t.reduce((s, f) => s + f.interes, 0)).toBeCloseTo(1112.92, 1);
  });
  it('compara ofertas', () => {
    const r = compararOfertas([
      { nombre: 'A', monto: 5000, tasaEfectivaAnual: 0.2205, meses: 24 },
      { nombre: 'B', monto: 5000, tasaEfectivaAnual: 0.1677, meses: 24 },
      { nombre: 'C', monto: 5000, tasaEfectivaAnual: 0.1677, meses: 24, gastosIniciales: 200 },
    ]);
    expect(r.map((x) => x.esLaMasBarata)).toEqual([false, true, false]);
  });
  it('relación cuota/ingreso', () => {
    expect(relacionCuotaIngreso(100, 1000).nivel).toBe('comodo');
    expect(relacionCuotaIngreso(300, 1000).nivel).toBe('ajustado');
    expect(relacionCuotaIngreso(500, 1000).nivel).toBe('riesgoso');
    expect(relacionCuotaIngreso(100, 0).nivel).toBe('riesgoso');
  });
  it('datos de entidades: topes BCE verificados, JEP no, Pichincha sin cifra', () => {
    const [prod, pich, jep] = ENTIDADES;
    expect(prod.productos.map((p) => p.tasaEfectivaAnual.valor)).toEqual([0.107, 0.1677, 0.2205, 0.2489, 0.2823]);
    expect(prod.productos.every((p) => p.tipoTasa === 'tope BCE' && p.tasaEfectivaAnual.verificado && p.vigencia === 'marzo 2026')).toBe(true);
    expect(jep.productos.map((p) => p.tasaEfectivaAnual.valor)).toEqual([0.1677, 0.2194]);
    expect(jep.productos.every((p) => !p.tasaEfectivaAnual.verificado)).toBe(true);
    expect(pich.productos[0].tasaEfectivaAnual.valor).toBeNull();
    expect(ENTIDADES.filter((e) => e.id !== 'biess').flatMap((e) => e.productos).every((p) => p.plazoMaxMeses.valor === null && p.montoMax.valor === null)).toBe(true);
    const biess = ENTIDADES.find((e) => e.id === 'biess')!;
    expect(biess.productos.map((p) => p.tasaEfectivaAnual.valor)).toEqual([0.065, 0.0299]);
    expect(biess.productos.every((p) => !p.tasaEfectivaAnual.verificado)).toBe(true);
  });
});
