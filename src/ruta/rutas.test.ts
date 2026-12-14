import { describe, expect, it } from 'vitest';
import { claveRuta } from '../hooks/useRuta';
import { PROGRESO_VACIO, completarNivel, estados, marcarEntregable, progresoGlobal } from './progreso';
import { RUTA_IDS, nivelAqui, nivelesDe, rangoNivel, sueldoParaBase, temasDeNivel, buscarNivel } from './rutas';
import { calcularDependencia } from '../core';

describe('rutas', () => {
  it('cada ruta tiene 8 niveles de 0 a 7 y ids sin repetir', () => {
    for (const r of RUTA_IDS) expect(nivelesDe(r).map((n) => n.numero)).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
    const ids = RUTA_IDS.flatMap((r) => nivelesDe(r).map((n) => n.id));
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('el progreso de cada ruta se guarda por separado', () => {
    expect(claveRuta('dependencia')).not.toBe(claveRuta('empresa'));
    const dep = nivelesDe('dependencia');
    const emp = nivelesDe('empresa');
    let p = marcarEntregable(PROGRESO_VACIO, dep[0].id, true);
    p = completarNivel(p, dep[0].id);
    expect(progresoGlobal(dep, p).completados).toBe(1);
    expect(progresoGlobal(emp, PROGRESO_VACIO).completados).toBe(0);
    expect(estados(dep, p)[1]).toBe('en_curso');
  });
  it('"Estás aquí" solo existe en dependencia y con sueldo', () => {
    const r510 = calcularDependencia({ sueldoMensual: 510 });
    expect(nivelAqui('dependencia', r510)).toBe(1);
    expect(nivelAqui('empresa', r510)).toBeNull();
    expect(nivelAqui('dependencia', calcularDependencia({ sueldoMensual: 0 }))).toBeNull();
    expect(nivelAqui('dependencia', calcularDependencia({ sueldoMensual: 1500 }))).toBe(5);
  });
  it('rangos usan los límites reales', () => {
    expect(sueldoParaBase(12208)).toBeCloseTo(1123.5, 1);
    expect(rangoNivel('dependencia', 1)).toContain('1.123,5');
    expect(rangoNivel('empresa', 0)).toBeNull();
  });
  it('temas: lecciones leídas + entregable', () => {
    const n = nivelesDe('empresa')[1];
    const t = temasDeNivel(n, { [n.lecciones[0]?.id ?? 'x']: true }, true);
    expect(t.total).toBe(n.lecciones.length + 1);
    expect(t.hechos).toBe((n.lecciones.length > 0 ? 1 : 0) + 1);
  });
  it('buscarNivel encuentra por id y respeta la ruta', () => {
    const d = nivelesDe('dependencia')[2];
    expect(buscarNivel(d.id)?.ruta).toBe('dependencia');
    expect(buscarNivel(d.id, 'empresa')).toBeNull();
  });
});
