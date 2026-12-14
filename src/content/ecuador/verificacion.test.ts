import { describe, expect, it } from 'vitest';
import { PARAMETROS_2026, TOPES_RIMPE } from '../../core';
import { NIVELES, NIVELES_DEPENDENCIA, PARAMETROS } from './index';

const textos = [...NIVELES, ...NIVELES_DEPENDENCIA].flatMap((n) => [...n.matematica, ...n.ecuador]);

describe('marcas de verificación en el contenido', () => {
  it('ningún texto del contenido dice «sin verificar»: lo pendiente dice «por confirmar»', () => {
    expect(textos.filter((t) => /sin verificar/i.test(t))).toEqual([]);
    expect([...NIVELES, ...NIVELES_DEPENDENCIA].flatMap((n) => n.parametros).map((p) => p.nombre).filter((t) => /sin verificar/i.test(t))).toEqual([]);
  });
  it('lo verificado en el núcleo no se marca como pendiente en el texto', () => {
    expect(PARAMETROS_2026.fraccionBasica.verificado).toBe(true);
    expect(TOPES_RIMPE.negocioPopular.verificado && TOPES_RIMPE.emprendedor.verificado).toBe(true);
    const tramo = textos.find((t) => t.includes('12.208'));
    expect(tramo).toBeDefined();
    expect(tramo).not.toMatch(/confirmar/i);
  });
  it('lo pendiente sí queda marcado como «por confirmar» en sus parámetros', () => {
    expect(PARAMETROS.some((p) => !p.verificado)).toBe(true);
  });
});
