import { describe, expect, it } from 'vitest';
import { cifra } from './calculo';
import { leerDinero, opcionesAdivina } from './adivina';

describe('adivina antes de ver', () => {
  it('lee las cifras tal como las escribe cifra()', () => {
    for (const n of [48.2, 510, 1234, 0.5, 12208]) expect(leerDinero(cifra(n))).toBeCloseTo(n, 2);
    expect(leerDinero('$-5')).toBe(-5);
    expect(leerDinero('1/2')).toBeNull();
    expect(leerDinero('2/4')).toBeNull();
  });
  it('tres opciones distintas y la correcta entre ellas', () => {
    const o = opcionesAdivina(cifra(48.2));
    expect(o).not.toBeNull();
    expect(o!.valores).toHaveLength(3);
    expect(new Set(o!.valores).size).toBe(3);
    expect(o!.valores).toContain(48.2);
    expect(o!.valores).toContain(24.1);
    expect(o!.valores).toContain(96.4);
  });
  it('sin sentido si no es dinero o no es positivo', () => {
    expect(opcionesAdivina('$0')).toBeNull();
    expect(opcionesAdivina('1/2')).toBeNull();
    expect(opcionesAdivina('$-40')).toBeNull();
  });
});
