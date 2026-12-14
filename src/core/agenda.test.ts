import { describe, it, expect } from 'vitest';
import { proximasFechas, aIcs, rangoAviso, siguienteHabil, urgenciaDe, type PerfilAgenda } from './agenda';

const dep = (n: number, extra: Partial<PerfilAgenda> = {}): PerfilAgenda => ({ rutaTipo: 'dependencia', novenoDigito: n, recordatoriosPropios: [], ...extra });

describe('agenda', () => {
  it('renta: dígito 1 es 10 de marzo 2026 (martes)', () => {
    const f = proximasFechas(new Date(2026, 0, 5), dep(1));
    expect(f[0]).toMatchObject({ tipo: 'renta', fecha: '2026-03-10', diasRestantes: 64, urgencia: 'ok', verificado: true });
  });
  it('fin de semana pasa al lunes; dígito 0 (28, sábado) -> 30', () => {
    expect(proximasFechas(new Date(2026, 0, 5), dep(3))[0].fecha).toBe('2026-03-16');
    expect(proximasFechas(new Date(2026, 0, 5), dep(0))[0].fecha).toBe('2026-03-30');
  });
  it('feriados editables mueven la fecha', () => {
    expect(proximasFechas(new Date(2026, 0, 5), dep(3, { feriados: ['2026-03-16'] }))[0].fecha).toBe('2026-03-17');
    expect(siguienteHabil(Date.UTC(2026, 2, 14))).toBe(Date.UTC(2026, 2, 16));
  });
  it('si ya pasó este año, usa el próximo', () => {
    expect(proximasFechas(new Date(2026, 11, 14), dep(1))[0].fecha).toBe('2027-03-10');
  });
  it('urgencia', () => {
    expect(urgenciaDe(3)).toBe('urgente');
    expect(urgenciaDe(4)).toBe('pronto');
    expect(urgenciaDe(14)).toBe('pronto');
    expect(urgenciaDe(15)).toBe('ok');
    expect(proximasFechas(new Date(2026, 2, 8), dep(1))[0].urgencia).toBe('urgente');
  });
  it('IVA mensual: día del dígito del mes siguiente, no verificado', () => {
    const f = proximasFechas(new Date(2026, 4, 5), { rutaTipo: 'empresa', novenoDigito: 2, regimen: 'Régimen general', recordatoriosPropios: [] });
    const iva = f.find((x) => x.tipo === 'iva-mensual')!;
    expect(iva.fecha).toBe('2026-05-12');
    expect(iva.verificado).toBe(false);
  });
  it('RIMPE anual en abril, no verificado', () => {
    const f = proximasFechas(new Date(2026, 0, 5), { rutaTipo: 'empresa', novenoDigito: 1, regimen: 'RIMPE Emprendedor', recordatoriosPropios: [] });
    const r = f.find((x) => x.tipo === 'rimpe-anual')!;
    expect(r.fecha).toBe('2026-04-10');
    expect(r.verificado).toBe(false);
    expect(f.some((x) => x.tipo === 'renta')).toBe(false);
  });
  it('RIMPE 3 años: fin y avisos a 6, 3 y 1 mes', () => {
    const f = proximasFechas(new Date(2026, 0, 5), { rutaTipo: 'empresa', novenoDigito: 1, regimen: 'RIMPE Emprendedor', inicioRimpeEmprendedor: '2024-01-31', recordatoriosPropios: [] });
    const r = f.filter((x) => x.tipo === 'rimpe-3-anios');
    expect(r.map((x) => x.fecha)).toEqual(['2026-07-31', '2026-10-31', '2026-12-31', '2027-01-31']);
    expect(r.every((x) => !x.verificado && /RUC/.test(x.nota))).toBe(true);
  });
  it('patente y recordatorios solo con fecha del usuario, ordenados', () => {
    const f = proximasFechas(new Date(2026, 0, 5), dep(1, { fechaPatente: '2026-02-01', recordatoriosPropios: [{ titulo: 'Entregar balance', fecha: '2026-01-20', tipo: 'documento' }, { titulo: 'Vieja', fecha: '2025-01-01' }] }));
    expect(f.map((x) => x.tipo)).toEqual(['documento', 'patente', 'renta']);
    expect(proximasFechas(new Date(2026, 0, 5), dep(1)).some((x) => x.tipo === 'patente')).toBe(false);
  });
  it('rangoAviso', () => {
    expect(rangoAviso('2026-03-10')).toEqual({ desde: '2026-02-24', hasta: '2026-03-10' });
  });
  it('.ics válido', () => {
    const f = proximasFechas(new Date(2026, 0, 5), dep(1, { recordatoriosPropios: [{ titulo: 'Doc, con; coma', fecha: '2026-01-20' }] }));
    const ics = aIcs(f, new Date(Date.UTC(2026, 0, 5, 12)));
    expect(ics.startsWith('BEGIN:VCALENDAR\r\nVERSION:2.0')).toBe(true);
    expect(ics.endsWith('END:VCALENDAR\r\n')).toBe(true);
    expect((ics.match(/BEGIN:VEVENT/g) ?? []).length).toBe(f.length);
    expect((ics.match(/BEGIN:VALARM/g) ?? []).length).toBe(f.length * 2);
    expect(ics).toContain('TRIGGER:-P7D');
    expect(ics).toContain('TRIGGER:-P1D');
    expect(ics).toContain('DTSTART;VALUE=DATE:20260310');
    expect(ics).toContain('DTSTAMP:20260105T120000Z');
    expect(ics).toContain('SUMMARY:Doc\\, con\\; coma');
    expect(ics.split('\r\n').every((l) => new TextEncoder().encode(l).length <= 75)).toBe(true);
  });
});
