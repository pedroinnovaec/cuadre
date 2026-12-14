import { describe, expect, it } from 'vitest';
import * as C from './cuadri';
import { FECHAS_PARA_LLENAR, claveFecha, marcarCumplida, nivelTranquilidad, sanearTranquilidad, TRANQUILIDAD_VACIA } from './tranquilidad';
import { acumulado, mesSinEfectivo, proyectarSaldo } from './proyeccion';

describe('Cuadri (reglas, no IA)', () => {
  it('cuota sobre 35 % del ingreso avisa', () => {
    expect(C.consejoCuota(400, 1000)).toMatch(/35 %/);
    expect(C.consejoCuota(300, 1000)).toMatch(/pesa/);
    expect(C.consejoCuota(100, 1000)).toMatch(/cómoda/);
    expect(C.consejoCuota(0, 1000)).toBeNull();
    expect(C.consejoCuota(100, 0)).toBeNull();
  });
  it('todas las frases tienen 12 palabras o menos', () => {
    const frases = [
      C.consejoCuota(400, 1000), C.consejoCuota(300, 1000), C.consejoCuota(100, 1000),
      C.consejoSueldo({ sueldo: 0, gastosAnuales: 0, tope: 0, declara: false }),
      C.consejoSueldo({ sueldo: 900, gastosAnuales: 9000, tope: 5000, declara: true }),
      C.consejoSueldo({ sueldo: 900, gastosAnuales: 0, tope: 5000, declara: true }),
      C.consejoSueldo({ sueldo: 900, gastosAnuales: 100, tope: 5000, declara: false }),
      C.consejoDosIngresos({ variableAnual: 0, promedio: 0, mesBajo: 0, declara: false }),
      C.consejoDosIngresos({ variableAnual: 5000, promedio: 400, mesBajo: 100, declara: true }),
      C.consejoDosIngresos({ variableAnual: 5000, promedio: 400, mesBajo: 300, declara: true }),
      C.consejoDosIngresos({ variableAnual: 5000, promedio: 400, mesBajo: 300, declara: false }),
      C.consejoRegimen({ ventasAnuales: 100, margenAlTope: null, proximoTope: null }),
      C.consejoRegimen({ ventasAnuales: 19000, margenAlTope: 1000, proximoTope: 20000 }),
      C.consejoRegimen({ ventasAnuales: 5000, margenAlTope: 15000, proximoTope: 20000 }),
      C.consejoMesBajo({ cubre: true, mesesColchon: null }), C.consejoMesBajo({ cubre: false, mesesColchon: 1 }), C.consejoMesBajo({ cubre: false, mesesColchon: null }),
      C.consejoColchon(10), C.consejoColchon(45), C.consejoColchon(90),
      C.consejoMargen(-1), C.consejoMargen(0.1), C.consejoMargen(0.4),
    ];
    for (const f of frases) {
      expect(f).not.toBeNull();
      expect(C.palabras(f as string)).toBeLessThanOrEqual(C.MAX_PALABRAS_CONSEJO);
    }
  });
  it('sin datos no hay consejo', () => {
    expect(C.consejoRegimen({ ventasAnuales: 0, margenAlTope: null, proximoTope: null })).toBeNull();
    expect(C.consejoColchon(null)).toBeNull();
    expect(C.consejoMesBajo({ cubre: null, mesesColchon: null })).toBeNull();
  });
});

describe('Tranquilidad', () => {
  it('sube con cada fecha cumplida y no cuenta dos veces la misma', () => {
    let e = TRANQUILIDAD_VACIA;
    expect(nivelTranquilidad(e)).toMatchObject({ porcentaje: 0, etapa: 'semilla' });
    e = marcarCumplida(e, claveFecha('renta-2027', '2027-03-10'), '2026-12-14');
    expect(nivelTranquilidad(e)).toMatchObject({ cumplidas: 1, porcentaje: 20, etapa: 'brote' });
    expect(marcarCumplida(e, claveFecha('renta-2027', '2027-03-10'), '2026-12-20')).toBe(e);
    for (let i = 0; i < FECHAS_PARA_LLENAR + 2; i++) e = marcarCumplida(e, `f${i}@2027-01-0${(i % 9) + 1}`, '2026-12-14');
    expect(nivelTranquilidad(e)).toMatchObject({ porcentaje: 100, etapa: 'arbol' });
  });
  it('lo guardado se sanea', () => {
    expect(sanearTranquilidad(null)).toBeNull();
    expect(sanearTranquilidad({ cumplidas: 3 })).toBeNull();
    expect(sanearTranquilidad({ cumplidas: { a: '2026-01-01', b: 5, c: 'ayer' } })).toEqual({ cumplidas: { a: '2026-01-01' } });
  });
});

describe('proyección «si sigues así»', () => {
  it('saldo mes a mes y mes sin efectivo', () => {
    const s = proyectarSaldo(800, -300, 12);
    expect(s).toHaveLength(13);
    expect(s[0]).toBe(800);
    expect(s[2]).toBe(200);
    expect(mesSinEfectivo(s)).toBe(3);
    expect(mesSinEfectivo(proyectarSaldo(100, 50, 12))).toBeNull();
  });
  it('acumulado empieza en cero', () => {
    expect(acumulado([100, 200, 50])).toEqual([0, 100, 300, 350]);
  });
});
