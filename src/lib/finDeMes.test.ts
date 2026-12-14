import { describe, expect, it } from 'vitest';
import { calcularDependencia } from '../core';
import { finDeMesDependencia, finDeMesEmpresa } from './finDeMes';

describe('Tu fin de mes', () => {
  it('sin sueldo pide el sueldo', () => {
    expect(finDeMesDependencia(0, null)).toMatchObject({ cifra: null, a: '/sueldo' });
  });
  it('con sueldo bajo el límite: líquido y agenda', () => {
    const r = calcularDependencia({ sueldoMensual: 510 });
    const f = finDeMesDependencia(510, r);
    expect(f.cifra).toBeCloseTo(510 - 510 * 0.0945, 6);
    expect(f.a).toBe('/agenda');
  });
  it('con impuesto: aparta la doceava parte', () => {
    const r = calcularDependencia({ sueldoMensual: 3000 });
    expect(r.impuestoNeto).toBeGreaterThan(0);
    const f = finDeMesDependencia(3000, r);
    expect(f.paso).toContain(String(Math.ceil(r.impuestoNeto / 12)));
  });
  it('empresa: utilidad, o equilibrio si es negativa', () => {
    const base = { nombre: '', ventasMensuales: 3000, costoVentasMensual: 2100, costosFijosMensuales: 600, efectivoDisponible: 0, inventarioValor: 0, precioPromedio: 2.5, costoVariableUnitario: 1.75 };
    expect(finDeMesEmpresa(base)).toMatchObject({ cifra: 300, a: '/flujo' });
    expect(finDeMesEmpresa({ ...base, costosFijosMensuales: 1500 })).toMatchObject({ cifra: -600, a: '/equilibrio' });
    expect(finDeMesEmpresa({ ...base, ventasMensuales: 0 })).toMatchObject({ cifra: null, a: '/diagnostico' });
  });
});
