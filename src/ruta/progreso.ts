/**
 * Lógica pura de la Ruta (sin React): estado de cada nivel, progreso global y
 * desbloqueo SUAVE. Nada se bloquea de verdad: un nivel "bloqueado" solo muestra
 * la recomendación de completar el anterior y el usuario puede entrar igual.
 */

import { esObjeto, mapaBooleano } from '../lib/storage';

export type EstadoNivel = 'bloqueado' | 'en_curso' | 'completado';

export interface NivelBasico {
  id: string;
  numero: number;
  titulo: string;
}

export interface ProgresoRuta {
  /** Niveles que el usuario decidió abrir aunque el anterior no esté completo. */
  iniciados: Record<string, boolean>;
  /** Casilla "ya tengo mi entregable". */
  entregables: Record<string, boolean>;
  completados: Record<string, boolean>;
}

export const PROGRESO_VACIO: ProgresoRuta = { iniciados: {}, entregables: {}, completados: {} };

export function estadoNivel(niveles: NivelBasico[], p: ProgresoRuta, indice: number): EstadoNivel {
  const n = niveles[indice];
  if (!n) return 'bloqueado';
  if (p.completados[n.id]) return 'completado';
  if (indice === 0) return 'en_curso';
  if (p.iniciados[n.id]) return 'en_curso';
  const anterior = niveles[indice - 1];
  return p.completados[anterior.id] ? 'en_curso' : 'bloqueado';
}

export function estados(niveles: NivelBasico[], p: ProgresoRuta): EstadoNivel[] {
  return niveles.map((_, i) => estadoNivel(niveles, p, i));
}

/** Primer nivel sin completar: es el "siguiente paso" recomendado. */
export function nivelActual<T extends NivelBasico>(niveles: T[], p: ProgresoRuta): T | null {
  return niveles.find((n) => !p.completados[n.id]) ?? null;
}

export interface ResumenProgreso {
  completados: number;
  total: number;
  porcentaje: number; // 0-100, entero
}

export function progresoGlobal(niveles: NivelBasico[], p: ProgresoRuta): ResumenProgreso {
  const total = niveles.length;
  const completados = niveles.filter((n) => p.completados[n.id]).length;
  return { completados, total, porcentaje: total === 0 ? 0 : Math.round((completados / total) * 100) };
}

/** Mensaje de desbloqueo suave; null si no hace falta avisar. */
export function avisoDesbloqueo(niveles: NivelBasico[], p: ProgresoRuta, indice: number): string | null {
  if (estadoNivel(niveles, p, indice) !== 'bloqueado') return null;
  const previo = niveles[indice - 1];
  if (!previo) return null;
  return `Te recomendamos completar primero el nivel ${previo.numero}: ${previo.titulo}. Puedes mirar este nivel igual.`;
}

/** Completar exige marcar el entregable; es la única condición. */
export function puedeCompletar(p: ProgresoRuta, id: string): boolean {
  return !!p.entregables[id];
}

export function marcarEntregable(p: ProgresoRuta, id: string, valor: boolean): ProgresoRuta {
  const entregables = { ...p.entregables, [id]: valor };
  // Si quitas el entregable, el nivel deja de estar completado.
  const completados = valor ? p.completados : { ...p.completados, [id]: false };
  return { ...p, entregables, completados };
}

export function completarNivel(p: ProgresoRuta, id: string): ProgresoRuta {
  if (!puedeCompletar(p, id)) return p;
  return { ...p, completados: { ...p.completados, [id]: true } };
}

export function reabrirNivel(p: ProgresoRuta, id: string): ProgresoRuta {
  return { ...p, completados: { ...p.completados, [id]: false } };
}

export function iniciarNivel(p: ProgresoRuta, id: string): ProgresoRuta {
  return p.iniciados[id] ? p : { ...p, iniciados: { ...p.iniciados, [id]: true } };
}

/** Valida lo leído de localStorage: devuelve un progreso con la forma correcta o null. */
export function sanearProgreso(crudo: unknown): ProgresoRuta | null {
  if (!esObjeto(crudo)) return null;
  return {
    iniciados: mapaBooleano(crudo.iniciados) ?? {},
    entregables: mapaBooleano(crudo.entregables) ?? {},
    completados: mapaBooleano(crudo.completados) ?? {},
  };
}
