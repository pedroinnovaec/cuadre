import { describe, expect, it } from 'vitest';
import { armarPregunta, preguntarIa, responderLocal, urlIaValida } from './asesor';

const c = { sueldo: 510, nivel: 1, cuotaPct: 30 };
describe('asesor', () => {
  it('responde por tema y trae enlace', () => {
    expect(responderLocal('¿Me conviene un préstamo?', c).ir?.ruta).toBe('/decide');
    expect(responderLocal('Quiero una casa', c).ir?.ruta).toBe('/credito');
    expect(responderLocal('jubilación', c).ir?.ruta).toBe('/aportes');
    expect(responderLocal('', c).texto).toContain('Escribe');
  });
  it('arma la pregunta con tus números', () => {
    expect(armarPregunta(' ¿Pido crédito? ', c)).toContain('Sueldo mensual: $510');
  });
  it('solo https', () => {
    expect(urlIaValida('http://x.com')).toBe(false);
    expect(urlIaValida('https://x.com/ia')).toBe(true);
  });
  it('llama a tu IA y valida la forma', async () => {
    const ok = (async () => ({ ok: true, status: 200, json: async () => ({ respuesta: 'hola' }) })) as unknown as typeof fetch;
    const mal = (async () => ({ ok: true, status: 200, json: async () => ({}) })) as unknown as typeof fetch;
    expect(await preguntarIa('https://x.com', 'p', c, ok)).toEqual({ ok: true, texto: 'hola' });
    expect((await preguntarIa('https://x.com', 'p', c, mal)).ok).toBe(false);
    expect((await preguntarIa('http://x.com', 'p', c, ok)).ok).toBe(false);
  });
});
