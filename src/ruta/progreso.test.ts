import { describe, expect, it } from 'vitest';
import {
  PROGRESO_VACIO, avisoDesbloqueo, completarNivel, estadoNivel, estados, iniciarNivel,
  marcarEntregable, nivelActual, progresoGlobal, puedeCompletar, reabrirNivel,
} from './progreso';

const NIVELES = [
  { id: 'a', numero: 1, titulo: 'Idea' },
  { id: 'b', numero: 2, titulo: 'Proveedores' },
  { id: 'c', numero: 3, titulo: 'Precio' },
];

describe('estado de niveles', () => {
  it('al inicio solo el primero está en curso', () => {
    expect(estados(NIVELES, PROGRESO_VACIO)).toEqual(['en_curso', 'bloqueado', 'bloqueado']);
  });
  it('completar un nivel libera el siguiente', () => {
    const p = { ...PROGRESO_VACIO, completados: { a: true } };
    expect(estados(NIVELES, p)).toEqual(['completado', 'en_curso', 'bloqueado']);
  });
  it('abrir un nivel adelantado lo deja en curso (bloqueo suave)', () => {
    const p = iniciarNivel(PROGRESO_VACIO, 'c');
    expect(estadoNivel(NIVELES, p, 2)).toBe('en_curso');
  });
  it('un índice fuera de rango es bloqueado', () => {
    expect(estadoNivel(NIVELES, PROGRESO_VACIO, 9)).toBe('bloqueado');
  });
});

describe('aviso de desbloqueo suave', () => {
  it('recomienda el nivel anterior pero no impide nada', () => {
    const msg = avisoDesbloqueo(NIVELES, PROGRESO_VACIO, 1);
    expect(msg).toContain('Te recomendamos completar');
    expect(msg).toContain('Idea');
  });
  it('no avisa si el anterior está completo ni en el nivel 1', () => {
    expect(avisoDesbloqueo(NIVELES, { ...PROGRESO_VACIO, completados: { a: true } }, 1)).toBeNull();
    expect(avisoDesbloqueo(NIVELES, PROGRESO_VACIO, 0)).toBeNull();
  });
});

describe('entregable y completar', () => {
  it('no se completa sin entregable', () => {
    expect(puedeCompletar(PROGRESO_VACIO, 'a')).toBe(false);
    expect(completarNivel(PROGRESO_VACIO, 'a')).toBe(PROGRESO_VACIO);
  });
  it('con entregable se completa; quitarlo lo reabre', () => {
    let p = marcarEntregable(PROGRESO_VACIO, 'a', true);
    p = completarNivel(p, 'a');
    expect(p.completados.a).toBe(true);
    p = marcarEntregable(p, 'a', false);
    expect(p.completados.a).toBe(false);
  });
  it('reabrir no borra el entregable', () => {
    let p = completarNivel(marcarEntregable(PROGRESO_VACIO, 'a', true), 'a');
    p = reabrirNivel(p, 'a');
    expect(p.completados.a).toBe(false);
    expect(p.entregables.a).toBe(true);
  });
  it('no muta el estado anterior', () => {
    const antes = JSON.stringify(PROGRESO_VACIO);
    marcarEntregable(PROGRESO_VACIO, 'a', true);
    expect(JSON.stringify(PROGRESO_VACIO)).toBe(antes);
  });
});

describe('progreso global', () => {
  it('calcula porcentaje redondeado', () => {
    expect(progresoGlobal(NIVELES, PROGRESO_VACIO)).toEqual({ completados: 0, total: 3, porcentaje: 0 });
    expect(progresoGlobal(NIVELES, { ...PROGRESO_VACIO, completados: { a: true } }).porcentaje).toBe(33);
    expect(progresoGlobal(NIVELES, { ...PROGRESO_VACIO, completados: { a: true, b: true, c: true } }).porcentaje).toBe(100);
  });
  it('lista vacía no divide por cero', () => {
    expect(progresoGlobal([], PROGRESO_VACIO).porcentaje).toBe(0);
  });
  it('nivelActual es el primero pendiente y null al terminar', () => {
    expect(nivelActual(NIVELES, { ...PROGRESO_VACIO, completados: { a: true } })?.id).toBe('b');
    expect(nivelActual(NIVELES, { ...PROGRESO_VACIO, completados: { a: true, b: true, c: true } })).toBeNull();
  });
});
