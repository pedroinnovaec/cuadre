import { describe, expect, it } from 'vitest';
import { calculoNivel, cifra } from './calculo';

const base = { sueldo: 0, ventas: 0, cargas: 0, gastosMes: 0, papeles: {} };
const texto = (c: ReturnType<typeof calculoNivel>) => c.piezas.map((p) => p.t + (p.sup ?? '')).join(' ') + ' = ' + c.resultado;

describe('calculoNivel', () => {
  it('formatea cifras como en Ecuador', () => {
    expect(cifra(48.2)).toBe('$48,20');
    expect(cifra(510)).toBe('$510');
    expect(cifra(5542.3)).toBe('$5.542');
  });
  it('dependencia 0: sueldo × aporte del IESS', () => {
    const c = calculoNivel('dependencia', 0, { ...base, sueldo: 510 });
    expect(texto(c)).toBe('$510 × 9,45 % = $48,20');
    expect(c.demo).toBe(false);
  });
  it('sin dato usa el ejemplo y lo marca', () => {
    const c = calculoNivel('dependencia', 3, base);
    expect(c.demo).toBe(true);
    expect(texto(c)).toBe('$510 − $48,20 = $461,80');
  });
  it('los 16 niveles devuelven cifras sin palabras y una lectura', () => {
    for (const ruta of ['dependencia', 'empresa'] as const) {
      for (let i = 0; i < 8; i++) {
        const c = calculoNivel(ruta, i, { ...base, sueldo: i < 4 ? 510 : 30000 / 12, ventas: 1500 });
        expect(c.piezas.length).toBeGreaterThan(1);
        expect(c.resultado).toMatch(/\d/);
        expect(c.lectura).toContain('igual a');
      }
    }
  });
  it('empresa 3: costos fijos entre margen', () => {
    expect(texto(calculoNivel('empresa', 3, { ...base, ventas: 1500 }))).toBe('$480 ÷ 40 % = $1.200');
  });
  it('empresa 0: cuenta los papeles marcados', () => {
    expect(calculoNivel('empresa', 0, { ...base, papeles: { ruc: true } }).resultado).toBe('1/2');
  });
});
