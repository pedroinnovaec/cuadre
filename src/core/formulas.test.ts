import { describe, it, expect } from 'vitest';
import { margenBruto, margenSobreCosto, precioParaMargenBruto, puntoEquilibrio, flujoCaja, roi, ordenDeCompra, analizarPrecio, diaVencimiento, ivaPorPagar, diagnostico } from './index';

describe('margenes', () => {
  it('bruto vs sobre costo: costo 60, precio 100', () => {
    expect(margenBruto(100, 60)).toBeCloseTo(0.4);
    expect(margenSobreCosto(100, 60)).toBeCloseTo(0.6667, 3);
  });
  it('precio para margen bruto 40% con costo 60 = 100', () => {
    expect(precioParaMargenBruto(60, 0.4)).toBeCloseTo(100);
  });
  it('sin división por cero', () => {
    expect(margenBruto(0, 5)).toBeNull();
    expect(margenSobreCosto(5, 0)).toBeNull();
    expect(precioParaMargenBruto(10, 1)).toBeNull();
  });
  it('alerta de pérdida', () => {
    expect(analizarPrecio({ costoUnitario: 10, precio: 9 }).alerta.estado).toBe('peligro');
  });
  it('comisión reduce utilidad', () => {
    const r = analizarPrecio({ costoUnitario: 6, precio: 10, comisionPct: 0.1 });
    expect(r.utilidadUnitaria).toBeCloseTo(3);
  });
});

describe('equilibrio', () => {
  it('fijos 600, precio 10, variable 4 => 100 unidades', () => {
    const r = puntoEquilibrio({ costosFijosMensuales: 600, precio: 10, costoVariableUnitario: 4, ventasEstimadasUnidades: 80 });
    expect(r.unidadesEquilibrio).toBe(100);
    expect(r.ventasEquilibrio).toBe(1000);
    expect(r.utilidadEstimada).toBe(-120);
    expect(r.alerta.estado).toBe('peligro');
  });
  it('precio bajo costo variable => null', () => {
    expect(puntoEquilibrio({ costosFijosMensuales: 100, precio: 3, costoVariableUnitario: 4 }).unidadesEquilibrio).toBeNull();
  });
});

describe('flujo', () => {
  it('detecta quiebre y días', () => {
    const r = flujoCaja({ efectivoInicial: 1000, ingresosMensuales: 1500, egresosMensuales: 2000, meses: 6 });
    expect(r.mesQuiebre).toBe(3);
    expect(r.diasSupervivencia).toBeCloseTo(15);
    expect(r.alerta.estado).toBe('peligro');
  });
  it('flujo positivo', () => {
    expect(flujoCaja({ efectivoInicial: 5000, ingresosMensuales: 3000, egresosMensuales: 2000 }).alerta.estado).toBe('bien');
  });
});

describe('roi', () => {
  it('invierto 500, retorno 650 => 30%', () => {
    const r = roi({ inversion: 500, retornoTotal: 650, mesesPeriodo: 3 });
    expect(r.roi).toBeCloseTo(0.3);
    expect(r.mesesRecuperacion).toBeCloseTo(2.307, 2);
  });
  it('inversión 0', () => expect(roi({ inversion: 0, retornoTotal: 10 }).roi).toBeNull());
});

describe('orden de compra', () => {
  it('calcula reorden y cantidad', () => {
    const r = ordenDeCompra({ demandaDiaria: 10, diasEntregaProveedor: 5, diasSeguridad: 2, stockActual: 40, costoUnitario: 2, diasCiclo: 15 });
    expect(r.stockSeguridad).toBe(20);
    expect(r.puntoReorden).toBe(70);
    expect(r.cantidadSugerida).toBe(180); // 10*(15+5)+20-40
    expect(r.costoTotalOc).toBe(360);
    expect(r.debePedirYa).toBe(true);
  });
  it('respeta mínimo del proveedor', () => {
    const r = ordenDeCompra({ demandaDiaria: 1, diasEntregaProveedor: 1, diasSeguridad: 0, stockActual: 0, costoUnitario: 1, diasCiclo: 5, minimoProveedor: 50 });
    expect(r.cantidadSugerida).toBe(50);
  });
});

describe('tributario', () => {
  it('vencimiento por noveno dígito', () => {
    expect(diaVencimiento(1)).toBe(10);
    expect(diaVencimiento(9)).toBe(26);
    expect(diaVencimiento(0)).toBe(28);
  });
  it('IVA', () => {
    expect(ivaPorPagar(1000, 400, 0.15).saldo).toBeCloseTo(90);
  });
});

describe('diagnostico', () => {
  it('negocio sano', () => {
    const d = diagnostico({ nombre: 'x', ventasMensuales: 5000, costoVentasMensual: 2500, costosFijosMensuales: 1500, efectivoDisponible: 4000, inventarioValor: 1000, precioPromedio: 10, costoVariableUnitario: 5 });
    expect(d.utilidad).toBe(1000);
    expect(d.estadoGeneral).not.toBe('peligro');
  });
});
