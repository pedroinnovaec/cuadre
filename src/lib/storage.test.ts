import { describe, expect, it } from 'vitest';
import { PERFIL_VACIO } from '../hooks/usePerfil';
import { SUELDO_VACIO, sanearSueldo } from '../hooks/useSueldo';
import { mapaBooleano, sanearGenerico, sanearPerfil } from './storage';
import { PROGRESO_VACIO, sanearProgreso, estados } from '../ruta/progreso';

describe('validación de localStorage', () => {
  it('progreso: rechaza strings, arrays y null', () => {
    for (const malo of ['hola', 5, null, [], undefined]) expect(sanearProgreso(malo)).toBeNull();
  });
  it('progreso: completa claves anidadas dañadas sin lanzar error', () => {
    const p = sanearProgreso({ iniciados: null, entregables: 'x', completados: { a: true, b: 'si' } });
    expect(p).toEqual({ iniciados: {}, entregables: {}, completados: { a: true } });
    expect(() => estados([{ id: 'a', numero: 0, titulo: 'A' }], p ?? PROGRESO_VACIO)).not.toThrow();
  });
  it('mapa booleano descarta valores que no son booleanos', () => {
    expect(mapaBooleano({ a: true, b: 1, c: false })).toEqual({ a: true, c: false });
    expect(mapaBooleano([true])).toBeNull();
  });
  it('perfil: números inválidos pasan a 0 y un string no se esparce', () => {
    const f = sanearPerfil(PERFIL_VACIO);
    expect(f('abc')).toBeNull();
    const p = f({ nombre: 12, ventasMensuales: 'x', precioPromedio: -4, efectivoDisponible: 800 })!;
    expect(p.nombre).toBe('');
    expect(p.ventasMensuales).toBe(0);
    expect(p.precioPromedio).toBe(0);
    expect(p.efectivoDisponible).toBe(800);
  });
  it('genérico: respeta la forma del valor inicial', () => {
    const f = sanearGenerico({ a: 1, b: 'x' });
    expect(f('texto')).toBeNull();
    expect(f({ a: 'no', b: 'ok', z: 9 })).toEqual({ a: 1, b: 'ok' });
  });
  it('sueldo: sanea tipos, cargas y noveno dígito', () => {
    expect(sanearSueldo(null)).toBeNull();
    const s = sanearSueldo({ sueldo: 'x', sbu: 1999, cargas: 40, noveno: 77, gastos: { salud: 30, vivienda: -5 } })!;
    expect(s).toMatchObject({ sueldo: 0, sbu: 2026, cargas: 5, noveno: 9 });
    expect(s.gastos).toEqual({ ...SUELDO_VACIO.gastos, salud: 30 });
  });
});
