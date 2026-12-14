import { describe, it, expect } from 'vitest';
import { calcularDosIngresos, calcularEmpresaVariable } from './ingresos';
import { calcularDependencia } from './dependencia';

describe('dos ingresos', () => {
  it('sin variable equivale a calcularDependencia', () => {
    const r = calcularDosIngresos({ sueldoFijo: 1500, variableMensual: [], tipoVariable: 'comisiones', cargas: 1, gastosAnuales: 3000 });
    const d = calcularDependencia({ sueldoMensual: 1500, cargas: 1, gastosAnuales: 3000 });
    expect(r.baseImponible).toBeCloseTo(d.baseImponible, 6);
    expect(r.impuestoNeto).toBeCloseTo(d.impuestoNeto, 6);
  });
  it('comisiones aportan 9,45 %: base a mano', () => {
    const r = calcularDosIngresos({ sueldoFijo: 1000, variableMensual: Array(12).fill(500), tipoVariable: 'comisiones' });
    expect(r.ingresoAnual).toBe(18000);
    expect(r.baseImponible).toBeCloseTo(18000 * (1 - 0.0945), 6);
    expect(r.aportes).toBeCloseTo(18000 * 0.0945, 6);
    expect(r.tramo).toBe(2);
  });
  it('independiente no aporta y obliga a declarar', () => {
    const r = calcularDosIngresos({ sueldoFijo: 1000, variableMensual: Array(12).fill(500), tipoVariable: 'independiente' });
    expect(r.baseImponible).toBeCloseTo(12000 * (1 - 0.0945) + 6000, 6);
    expect(r.debeDeclarar).toBe(true);
    expect(r.razonDeclarar).toMatch(/dos fuentes/);
  });
  it('mes bajo, alto, promedio y conservador', () => {
    const r = calcularDosIngresos({ sueldoFijo: 1000, variableMensual: [0, 300, 900], tipoVariable: 'independiente' });
    expect(r.mesBajo).toBe(1000);
    expect(r.mesAlto).toBe(1900);
    expect(r.promedioVariableMensual).toBe(400);
    expect(r.escenarioConservador.ingresoAnual).toBe(12000);
    expect(r.escenarioConservador.baseImponible).toBeLessThan(r.baseImponible);
  });
  it('comisiones con base bajo la fracción básica no obliga', () => {
    const r = calcularDosIngresos({ sueldoFijo: 500, variableMensual: [100], tipoVariable: 'comisiones' });
    expect(r.debeDeclarar).toBe(false);
  });
});

describe('empresa con ventas variables', () => {
  it('régimen, margen y meses', () => {
    const r = calcularEmpresaVariable({ ventasFijasMensuales: 1000, ventasVariablesMensuales: [0, 500, 1500], costosFijosMensuales: 1200, efectivo: 1000 });
    expect(r.ventasAnuales).toBe(12000 + 2000);
    expect(r.regimen).toBe('RIMPE Negocio Popular');
    expect(r.proximoTope).toBe(20000);
    expect(r.margenAlTope).toBe(6000);
    expect(r.mesBajo).toBe(1000);
    expect(r.mesAlto).toBe(2500);
    expect(r.cubreCostosMesBajo).toBe(false);
    expect(r.deficitMesBajo).toBe(200);
    expect(r.mesesColchon).toBe(5);
  });
  it('sin costos no hay colchón; régimen general sin tope', () => {
    const r = calcularEmpresaVariable({ ventasFijasMensuales: 30000, ventasVariablesMensuales: [] });
    expect(r.regimen).toBe('Régimen general');
    expect(r.proximoTope).toBeNull();
    expect(r.mesesColchon).toBeNull();
    expect(r.cubreCostosMesBajo).toBeNull();
  });
});
