import { describe, expect, it } from 'vitest';
import { mesesIngresados, sanearDosIngresos } from './useDosIngresos';

describe('dos ingresos guardados', () => {
  it('sanea forma, tipo y meses', () => {
    expect(sanearDosIngresos('x')).toBeNull();
    const r = sanearDosIngresos({ activo: true, tipo: 'raro', meses: [100, -5, 'a', 300] });
    expect(r?.tipo).toBe('comisiones');
    expect(r?.meses).toHaveLength(12);
    expect(r?.meses.slice(0, 4)).toEqual([100, 0, 0, 300]);
    expect(sanearDosIngresos({ activo: 1, tipo: 'independiente' })?.activo).toBe(false);
  });
  it('entrega al cálculo hasta el último mes con dato; un cero en medio cuenta', () => {
    expect(mesesIngresados(Array(12).fill(0))).toEqual([]);
    expect(mesesIngresados([200, 0, 400, 0, 0, 0, 0, 0, 0, 0, 0, 0])).toEqual([200, 0, 400]);
  });
});
