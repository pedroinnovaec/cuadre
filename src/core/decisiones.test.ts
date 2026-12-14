import { describe, expect, it } from 'vitest';
import { cuotaFrancesa } from './bancos';
import { deudaOAhorro, elegibilidadIess, evaluarPrestamo } from './decisiones';

describe('evaluarPrestamo', () => {
  it('cuota y veredicto cómodo', () => {
    const r = evaluarPrestamo({ monto: 1000, meses: 12, tasaEfectivaAnual: 0.1, ingresoMensual: 2000, otrasCuotas: 0 })!;
    expect(r.cuota).toBeCloseTo(cuotaFrancesa(1000, 0.1, 12), 8);
    expect(r.intereses).toBeCloseTo(r.cuota * 12 - 1000, 8);
    expect(r.veredicto).toBe('adelante');
  });
  it('las otras cuotas suman al peso', () => {
    const r = evaluarPrestamo({ monto: 1000, meses: 12, tasaEfectivaAnual: 0.1, ingresoMensual: 600, otrasCuotas: 200 })!;
    expect(r.veredicto).toBe('mejor-no');
  });
  it('sin ingreso es mejor no; monto 0 es null', () => {
    expect(evaluarPrestamo({ monto: 1000, meses: 12, tasaEfectivaAnual: 0.1, ingresoMensual: 0, otrasCuotas: 0 })!.veredicto).toBe('mejor-no');
    expect(evaluarPrestamo({ monto: 0, meses: 12, tasaEfectivaAnual: 0.1, ingresoMensual: 500, otrasCuotas: 0 })).toBeNull();
  });
});

describe('deudaOAhorro', () => {
  it('compara tasas', () => {
    expect(deudaOAhorro(0.2, 0.05)).toBe('pagar-deuda');
    expect(deudaOAhorro(0.04, 0.07)).toBe('ahorrar');
    expect(deudaOAhorro(0.05, 0.052)).toBe('igual');
  });
});

describe('elegibilidadIess', () => {
  it('cuenta lo que falta', () => {
    const e = elegibilidadIess(20, 8);
    expect(e.quirografario.ok).toBe(true);
    expect(e.hipotecario).toEqual({ ok: false, faltanTotal: 16, faltanConsecutivas: 4 });
  });
});
