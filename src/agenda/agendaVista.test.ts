import { describe, it, expect } from 'vitest';
import { proximasFechas, type FechaAgenda } from '../core/agenda';
import { agruparPorUrgencia, escalaLineaTiempo, fechaGrande, fechasParaAvisar, indiceRecordatorio, textoFaltan, validarRecordatorio, vistaRimpe, claveAviso } from './agendaVista';

const f = (id: string, dias: number, urgencia: FechaAgenda['urgencia']): FechaAgenda => ({
  id, titulo: id, fecha: '2026-01-01', tipo: 'documento', diasRestantes: dias, urgencia, fuente: '', verificado: true, nota: '', avisoDesde: '',
});

describe('formatos', () => {
  it('fecha grande', () => {
    expect(fechaGrande('2027-03-10')).toEqual({ dia: '10', mes: 'MAR', anio: '2027' });
    expect(fechaGrande('mal').dia).toBe('—');
  });
  it('faltan', () => {
    expect(textoFaltan(0)).toBe('Hoy');
    expect(textoFaltan(1)).toBe('Mañana');
    expect(textoFaltan(12)).toBe('Faltan 12 días');
  });
});

describe('agrupación y línea de tiempo', () => {
  it('agrupa por urgencia en orden', () => {
    const g = agruparPorUrgencia([f('a', 2, 'urgente'), f('b', 10, 'pronto'), f('c', 40, 'ok'), f('d', 3, 'urgente')]);
    expect(g.urgente.map((x) => x.id)).toEqual(['a', 'd']);
    expect(g.pronto).toHaveLength(1);
    expect(g.ok).toHaveLength(1);
  });
  it('escala 0 a 100 y excluye fuera de 90 días', () => {
    const p = escalaLineaTiempo([f('a', 0, 'urgente'), f('b', 45, 'ok'), f('c', 90, 'ok'), f('d', 91, 'ok')]);
    expect(p.map((x) => x.pos)).toEqual([0, 50, 100]);
  });
  it('puntos cercanos bajan de carril', () => {
    const p = escalaLineaTiempo([f('a', 10, 'pronto'), f('b', 12, 'pronto'), f('c', 14, 'pronto'), f('d', 60, 'ok')]);
    expect(p.map((x) => x.carril)).toEqual([0, 1, 2, 0]);
  });
  it('con perfil real: renta cae dentro de 90 días', () => {
    const fs = proximasFechas(new Date(2026, 11, 14), { rutaTipo: 'dependencia', novenoDigito: 1, recordatoriosPropios: [] });
    expect(escalaLineaTiempo(fs).length).toBe(1);
  });
});

describe('RIMPE 3 años', () => {
  it('sin fecha no hay vista', () => expect(vistaRimpe(new Date(2026, 0, 1), undefined)).toBeNull());
  it('mitad del camino y avisos', () => {
    const v = vistaRimpe(new Date(2027, 5, 15), '2026-01-01')!;
    expect(v.fin).toBe('2029-01-01');
    expect(v.pct).toBeGreaterThan(40);
    expect(v.pct).toBeLessThan(50);
    expect(v.avisos.map((a) => [a.meses, Math.round(a.pos)])).toEqual([[6, 83], [3, 92], [1, 97]]);
    expect(v.avisos.every((a) => !a.pasado)).toBe(true);
    expect(v.terminado).toBe(false);
  });
  it('pasados y terminado', () => {
    const v = vistaRimpe(new Date(2029, 5, 1), '2026-01-01')!;
    expect(v.terminado).toBe(true);
    expect(v.pct).toBe(100);
    expect(v.mesesRestantes).toBe(0);
    expect(v.avisos.every((a) => a.pasado)).toBe(true);
  });
});

describe('avisos y recordatorios', () => {
  it('solo pronto/urgente y no repetidos hoy', () => {
    const lista = [f('a', 2, 'urgente'), f('b', 10, 'pronto'), f('c', 40, 'ok')];
    expect(fechasParaAvisar(lista, [], '2026-12-14').map((x) => x.id)).toEqual(['a', 'b']);
    expect(fechasParaAvisar(lista, [claveAviso(lista[0], '2026-12-14')], '2026-12-14').map((x) => x.id)).toEqual(['b']);
    expect(fechasParaAvisar(lista, [claveAviso(lista[0], '2026-12-13')], '2026-12-14').map((x) => x.id)).toEqual(['a', 'b']);
  });
  it('índice de recordatorio propio', () => {
    expect(indiceRecordatorio('documento-3')).toBe(3);
    expect(indiceRecordatorio('patente')).toBeNull();
    expect(indiceRecordatorio('renta-2027')).toBeNull();
  });
  it('validación', () => {
    expect(validarRecordatorio('', '2027-01-01', '2026-12-14')).toMatch(/nombre/);
    expect(validarRecordatorio('x', '', '2026-12-14')).toMatch(/fecha/);
    expect(validarRecordatorio('x', '2026-12-01', '2026-12-14')).toMatch(/pasó/);
    expect(validarRecordatorio('x', '2027-01-01', '2026-12-14')).toBeNull();
  });
});
