import { describe, expect, it } from 'vitest';
import { TEXTOS_VISUALES } from '../content/ecuador/visual';
import { acotar, alturaBarra, aPixeles, posLineal, posPorZonas } from './escalas';
import {
  DEMO_SUELDO, DEMO_VENTAS, demoSueldoNivel, ETAPAS_SAS, TRAMOS_POR_NIVEL, esDemo, etapaSas, modeloCargas, modeloEquilibrio, modeloEscalera, modeloFlujo, modeloInteres,
  modeloLimite, modeloPlazos, modeloPrecio, modeloRegimen, modeloVan, serieCompuesta, van,
} from './modelos';
import { rangoCorto } from './rangos';

describe('escalas', () => {
  it('acota y mapea posiciones', () => {
    expect(acotar(5, 0, 1)).toBe(1);
    expect(acotar(NaN, 0, 1)).toBe(0);
    expect(posLineal(50, 200)).toBe(0.25);
    expect(posLineal(500, 200)).toBe(1);
    expect(posLineal(10, 0)).toBe(0);
    expect(aPixeles(0.5, 20, 320)).toBe(170);
    expect(alturaBarra(5, 10, 100)).toBe(50);
  });
  it('escala por zonas es continua y monótona', () => {
    const c = [20000, 300000], a = [0.3, 0.4, 0.3];
    expect(posPorZonas(0, c, a, 600000)).toBe(0);
    expect(posPorZonas(20000, c, a, 600000)).toBeCloseTo(0.3);
    expect(posPorZonas(300000, c, a, 600000)).toBeCloseTo(0.7);
    expect(posPorZonas(9e9, c, a, 600000)).toBe(1);
    let prev = -1;
    for (const v of [0, 5000, 19999, 20001, 100000, 299999, 300001, 500000]) { const p = posPorZonas(v, c, a, 600000); expect(p).toBeGreaterThanOrEqual(prev); prev = p; }
  });
});

describe('dependencia', () => {
  it('sin sueldo usa el ejemplo de 510 y lo declara', () => {
    expect(esDemo(0)).toBe(true);
    expect(modeloLimite(0).sueldo).toBe(DEMO_SUELDO);
  });
  it('base y límite: con 510 estás bajo el límite y el marcador va antes', () => {
    const m = modeloLimite(510);
    expect(m.base).toBeCloseTo(510 * 12 * (1 - 0.0945), 2);
    expect(m.bajo).toBe(true);
    expect(m.posBase).toBeLessThan(m.posLimite);
    expect(m.falta).toBeGreaterThan(0);
  });
  it('un sueldo alto supera el límite y el marcador queda a la derecha', () => {
    const m = modeloLimite(2000);
    expect(m.bajo).toBe(false);
    expect(m.posBase).toBeGreaterThan(m.posLimite);
    expect(m.posBase).toBeLessThanOrEqual(1);
  });
  it('cargas: personas llenas, tope y exceso', () => {
    const m = modeloCargas(2, 100);
    expect(m.personas.filter(Boolean)).toHaveLength(2);
    expect(m.tope).toBeCloseTo(11 * 821.8, 2);
    expect(m.excede).toBe(false);
    expect(modeloCargas(0, 2000).excede).toBe(true);
    expect(modeloCargas(9, 100).cargas).toBe(5);
    expect(modeloCargas(1, 0).gastosAnual).toBe(1800);
  });
  it('flujo: líquido = sueldo − IESS y monedas entre 1 y 6', () => {
    const m = modeloFlujo(1000);
    expect(m.iess).toBeCloseTo(94.5);
    expect(m.liquido).toBeCloseTo(905.5);
    for (const n of [m.monedas3, m.monedas4, m.monedasFondo]) { expect(n).toBeGreaterThanOrEqual(1); expect(n).toBeLessThanOrEqual(6); }
  });
  it('escalera: tramos del nivel y posición del usuario', () => {
    expect(TRAMOS_POR_NIVEL[7]).toEqual([6, 7, 8, 9]);
    const m = modeloEscalera(4, 1000); // base ~10.866: exento
    expect(m.tramoUsuario).toBe(0);
    expect(m.peldanos).toHaveLength(9);
    expect(m.peldanos.filter((p) => p.delNivel).map((p) => p.indice)).toEqual([1]);
    expect(m.peldanos.some((p) => p.aqui)).toBe(false);
    const alto = modeloEscalera(7, 5000);
    expect(alto.enEsteNivel).toBe(true);
    expect(alto.peldanos.find((p) => p.aqui)?.indice).toBe(alto.tramoUsuario);
    expect(Math.max(...alto.peldanos.map((p) => p.altura))).toBe(100);
  });
  it('el sueldo de ejemplo de cada nivel cae en un tramo de ese nivel', () => {
    for (const n of [4, 5, 6, 7]) {
      const m = modeloEscalera(n, 0);
      expect(m.enEsteNivel).toBe(true);
      expect(m.nivelUsuario).toBe(n);
      expect(demoSueldoNivel(n)).toBeGreaterThan(0);
    }
  });
  it('los niveles de la escalera coinciden con nivelDependencia', () => {
    for (const [nivel, tramos] of Object.entries(TRAMOS_POR_NIVEL)) {
      for (const t of tramos) expect(modeloEscalera(Number(nivel), 1).peldanos[t - 1].delNivel).toBe(true);
    }
  });
});

describe('empresa', () => {
  it('precio: costo + ganancia + IVA = total', () => {
    const m = modeloPrecio(1000);
    expect(m.costo + m.margen + m.iva).toBeCloseTo(m.total);
    expect(m.pctCosto + m.pctMargen + m.pctIva).toBeCloseTo(1);
    expect(modeloPrecio(0).ventas).toBe(DEMO_VENTAS);
  });
  it('plazos: la brecha es inventario + cobro − pago', () => {
    const m = modeloPlazos(1500);
    expect(m.brecha).toBe(30);
    expect(m.capital).toBeCloseTo(1500 * 0.6);
    expect(m.posPago).toBeLessThan(m.posCobro);
    expect(modeloPlazos(1500, 90, 10, 10).brecha).toBe(0);
  });
  it('equilibrio: 480 / 0,4 = 1.200 y quién gana', () => {
    const m = modeloEquilibrio(1000);
    expect(m.equilibrio).toBe(1200);
    expect(m.gana).toBe(false);
    expect(m.resultado).toBeCloseTo(-80);
    expect(modeloEquilibrio(3000).gana).toBe(true);
    expect(modeloEquilibrio(1200).resultado).toBeCloseTo(0);
    expect(modeloEquilibrio(0).gana).toBe(true); // sin dato se muestra el ejemplo de 1.500
  });
  it('régimen: topes de 20.000 y 300.000 al año', () => {
    expect(modeloRegimen(1000).indice).toBe(0); // 12.000
    expect(modeloRegimen(5000).indice).toBe(1); // 60.000
    expect(modeloRegimen(30000).indice).toBe(2); // 360.000
    expect(modeloRegimen(1000).pos).toBeLessThan(modeloRegimen(5000).pos);
    expect(modeloRegimen(5000).pos).toBeLessThan(modeloRegimen(30000).pos);
    expect(modeloRegimen(1000).posCortes[1]).toBeCloseTo(0.72);
  });
  it('interés compuesto crece más que el simple', () => {
    const s = serieCompuesta(1000, 0.12, 10);
    expect(s).toHaveLength(11);
    expect(s[0].compuesto).toBe(1000);
    expect(s[10].compuesto).toBeCloseTo(3105.85, 1);
    expect(s[10].simple).toBeCloseTo(2200);
    const m = modeloInteres(1000);
    expect(m.ganancia).toBeCloseTo(2105.85, 1);
  });
  it('VAN: fórmula y barras', () => {
    expect(van(100, [110], 0.1)).toBeCloseTo(0);
    expect(van(100, [60, 60], 0)).toBe(20);
    const m = modeloVan(1000);
    expect(m.barras).toHaveLength(5);
    expect(m.barras[0].valor).toBeLessThan(0);
    expect(Math.max(...m.barras.map((b) => b.alto))).toBe(70);
    expect(m.positivo).toBe(m.van > 0);
  });
  it('etapas hacia la SAS según el régimen', () => {
    expect(ETAPAS_SAS).toHaveLength(4);
    expect(etapaSas(1000)).toBe(1);
    expect(etapaSas(5000)).toBe(2);
    expect(etapaSas(30000)).toBe(3);
  });
});

describe('rangos y textos visuales', () => {
  it('rango corto solo con números y en el orden de los niveles', () => {
    expect(rangoCorto('dependencia', 0)).toBeNull();
    expect(rangoCorto('dependencia', 1)).toMatch(/^\$0 – \$\d/);
    expect(rangoCorto('dependencia', 7)).toMatch(/\+$/);
    expect(rangoCorto('empresa', 4)).toContain('300.000');
    expect(rangoCorto('empresa', 2)).toBeNull();
  });
  it('títulos ≤ 5 palabras, frases ≤ 12, nodos ≤ 3, 8 niveles por ruta', () => {
    const palabras = (t: string) => t.trim().split(/\s+/).length;
    for (const ruta of ['dependencia', 'empresa'] as const) {
      expect(TEXTOS_VISUALES[ruta]).toHaveLength(8);
      for (const t of TEXTOS_VISUALES[ruta]) {
        expect(palabras(t.titulo)).toBeLessThanOrEqual(5);
        expect(palabras(t.frase)).toBeLessThanOrEqual(12);
        expect(palabras(t.nodo)).toBeLessThanOrEqual(3);
      }
    }
  });
});
