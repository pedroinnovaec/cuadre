import { describe, it, expect } from 'vitest';
import { calcularDependencia, impuestoCausado, tramoDe, regimenPorVentas, diaVencimiento, PARAMETROS_2026 } from './index';

describe('calcularDependencia', () => {
  it('sueldo 510: bajo la base, nivel 1', () => {
    const r = calcularDependencia({ sueldoMensual: 510 });
    expect(r.aporteMensual).toBeCloseTo(48.195, 3);
    expect(r.baseImponible).toBeCloseTo(5541.66, 2);
    expect(r.faltaParaBase).toBeCloseTo(6666.34, 2);
    expect(r.impuestoCausado).toBe(0);
    expect(r.nivel).toBe(1);
    expect(r.decimoCuarto).toBe(482);
    expect(r.decimoTercero).toBeCloseTo(510);
  });
  it('sueldo 1.500: tramo 10 %, impuesto 242', () => {
    const r = calcularDependencia({ sueldoMensual: 1500 });
    expect(r.baseImponible).toBeCloseTo(16299, 2);
    expect(r.impuestoCausado).toBeCloseTo(242, 2);
    expect(r.nivel).toBe(5);
  });
  it('sueldo 3.000: tramo 15 %, impuesto 2.296,70', () => {
    const r = calcularDependencia({ sueldoMensual: 3000 });
    expect(r.impuestoCausado).toBeCloseTo(2296.7, 1);
    expect(r.nivel).toBe(6);
  });
  it('frontera de la base exenta', () => {
    expect(calcularDependencia({ sueldoMensual: 1123.5 }).nivel).toBe(1);
    expect(calcularDependencia({ sueldoMensual: 1123.6 }).nivel).toBe(4);
  });
  it('con cargas bajo la base: nivel 2', () => {
    expect(calcularDependencia({ sueldoMensual: 510, cargas: 2 }).nivel).toBe(2);
  });
  it('bordes: 0, negativo, texto, NaN', () => {
    for (const s of [0, -100, NaN, 'abc' as unknown as number]) {
      const r = calcularDependencia({ sueldoMensual: s });
      expect(r.baseImponible).toBe(0);
      expect(Number.isFinite(r.impuestoNeto)).toBe(true);
    }
  });
  it('rebaja 18 % con tope por canastas, nunca negativa', () => {
    const a = calcularDependencia({ sueldoMensual: 3000, cargas: 5, gastosAnuales: 50000 });
    expect(a.topeGastos).toBeCloseTo(16436, 2);
    expect(a.rebaja).toBeCloseTo(2958.48, 2);
    expect(a.impuestoNeto).toBe(0);
    const b = calcularDependencia({ sueldoMensual: 3000, gastosAnuales: -500 });
    expect(b.rebaja).toBe(0);
    expect(b.impuestoNeto).toBeCloseTo(b.impuestoCausado);
  });
  it('cargas mayores a 5 se limitan', () => {
    expect(calcularDependencia({ sueldoMensual: 100, cargas: 9 }).topeGastos).toBeCloseTo(20 * 821.8, 2);
  });
  it('parámetros editables', () => {
    const p = { ...PARAMETROS_2026, aportePersonal: { ...PARAMETROS_2026.aportePersonal, valor: 0.1 } };
    expect(calcularDependencia({ sueldoMensual: 1000, parametros: p }).aporteMensual).toBeCloseTo(100);
  });
});

describe('tabla de renta', () => {
  it('tramoDe e impuesto en los bordes', () => {
    expect(tramoDe(12208)).toBe(0);
    expect(tramoDe(12209)).toBe(1);
    expect(impuestoCausado(15549)).toBeCloseTo(167.05, 2);
    expect(impuestoCausado(-5)).toBe(0);
    expect(impuestoCausado(200000)).toBeCloseTo(24572 + (200000 - 109956) * 0.37, 2);
  });
});

describe('regimen y calendario', () => {
  it('RIMPE por ventas', () => {
    expect(regimenPorVentas(1500).regimen).toBe('RIMPE Negocio Popular');
    expect(regimenPorVentas(5000).regimen).toBe('RIMPE Emprendedor');
    expect(regimenPorVentas(30000).regimen).toBe('Régimen general');
    expect(regimenPorVentas(1500).faltaNegocioPopular).toBe(2000);
  });
  it('diaVencimiento con NaN no da NaN', () => {
    expect(Number.isFinite(diaVencimiento(NaN))).toBe(true);
  });
});
