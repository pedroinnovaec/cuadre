import { describe, it, expect } from 'vitest';
import { ENTIDADES } from '../content/ecuador/bancos';
import { barraCapitalInteres, clamp, CONSEJOS_CUADRI, mensajeTasa, ofertaInicial, prepararOferta, prepararOfertas, productoDe, semaforoCuota, tasaDeTexto, textoDeTasa, textoPlazo } from './creditoVista';

const palabras = (s: string) => s.split(/\s+/).filter(Boolean).length;

describe('tasa', () => {
  it('texto <-> fracción', () => {
    expect(tasaDeTexto('22,05')).toBeCloseTo(0.2205);
    expect(tasaDeTexto('22.05')).toBeCloseTo(0.2205);
    expect(tasaDeTexto('')).toBeNull();
    expect(tasaDeTexto('abc')).toBeNull();
    expect(tasaDeTexto('0')).toBeNull();
    expect(textoDeTasa(0.2205)).toBe('22,05');
    expect(textoDeTasa(null)).toBe('');
  });
  it('mensajes de tasa ≤ 12 palabras', () => {
    const tope = productoDe(ENTIDADES, 'produbanco').producto;
    const m1 = mensajeTasa(tope, '10,7')!;
    expect(m1).toMatch(/tope BCE, no la tasa del banco/i);
    expect(palabras(m1)).toBeLessThanOrEqual(8);
    expect(palabras(m1)).toBeLessThanOrEqual(12);
    const sin = productoDe(ENTIDADES, 'pichincha').producto;
    const m2 = mensajeTasa(sin, '')!;
    expect(palabras(m2)).toBeLessThanOrEqual(12);
    expect(mensajeTasa(productoDe(ENTIDADES, 'jep').producto, '16,77')).toBeNull();
  });
});

describe('ofertas', () => {
  it('Pichincha no tiene tasa precargada: no hay oferta hasta ingresarla', () => {
    const f = ofertaInicial(ENTIDADES, 'pichincha');
    expect(f.tasaTexto).toBe('');
    expect(prepararOferta(ENTIDADES, f, 5000)).toBeNull();
    expect(prepararOferta(ENTIDADES, { ...f, tasaTexto: '18' }, 5000)).not.toBeNull();
  });
  it('precarga del producto', () => {
    expect(ofertaInicial(ENTIDADES, 'produbanco').tasaTexto).toBe('10,7');
  });
  it('marca la más barata solo al comparar dos', () => {
    const a = { ...ofertaInicial(ENTIDADES, 'produbanco'), meses: 36 };
    const b = { ...ofertaInicial(ENTIDADES, 'jep'), meses: 36 };
    const uno = prepararOfertas(ENTIDADES, [a], 5000);
    expect(uno[0].esLaMasBarata).toBe(false);
    const dos = prepararOfertas(ENTIDADES, [a, b], 5000);
    expect(dos.filter((x) => x.esLaMasBarata)).toHaveLength(1);
    expect(dos.find((x) => x.esLaMasBarata)!.indice).toBe(0);
  });
  it('si una oferta no es válida, la otra no se marca como ganadora', () => {
    const a = ofertaInicial(ENTIDADES, 'produbanco');
    const b = ofertaInicial(ENTIDADES, 'pichincha');
    const r = prepararOfertas(ENTIDADES, [a, b], 5000);
    expect(r).toHaveLength(1);
    expect(r[0].esLaMasBarata).toBe(false);
  });
  it('gastos iniciales suman al costo', () => {
    const a = ofertaInicial(ENTIDADES, 'jep');
    const sin = prepararOfertas(ENTIDADES, [a], 5000)[0];
    const con = prepararOfertas(ENTIDADES, [{ ...a, gastos: 100 }], 5000)[0];
    expect(con.costoTotal).toBeCloseTo(sin.costoTotal + 100);
  });
});

describe('barra, semáforo y consejos', () => {
  it('barra suma 100', () => {
    const b = barraCapitalInteres(1000, 250, 50);
    expect(b.capital + b.intereses + b.gastos).toBeCloseTo(100);
    expect(barraCapitalInteres(0, 0)).toEqual({ capital: 100, intereses: 0, gastos: 0 });
  });
  it('semáforo por relación cuota/ingreso', () => {
    expect(semaforoCuota(100, 0).estado).toBe('sin-ingreso');
    expect(semaforoCuota(100, 1000).estado).toBe('comodo');
    expect(semaforoCuota(300, 1000).estado).toBe('ajustado');
    expect(semaforoCuota(500, 1000)).toMatchObject({ estado: 'riesgoso', icono: 'peligro' });
  });
  it('consejos de Cuadri ≤ 12 palabras', () => {
    for (const c of Object.values(CONSEJOS_CUADRI)) expect(palabras(c)).toBeLessThanOrEqual(12);
  });
  it('clamp y plazo', () => {
    expect(clamp(5, 10, 20)).toBe(10);
    expect(textoPlazo(36)).toBe('36 meses (3 años)');
    expect(textoPlazo(18)).toBe('18 meses (1 año y 6 meses)');
    expect(textoPlazo(6)).toBe('6 meses');
  });
});
