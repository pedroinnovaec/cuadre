/** Lógica pura de la pantalla Agenda: formatos, agrupación, escala de la línea de tiempo, RIMPE y avisos. */
import type { FechaAgenda, TipoFecha, Urgencia } from '../core/agenda';

const MS = 86400000;
const parse = (s: string): number | null => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s ?? '');
  if (!m) return null;
  const t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
  return Number.isNaN(t) ? null : t;
};
export const hoyIso = (d: Date) => new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())).toISOString().slice(0, 10);

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

/** '2027-03-10' -> { dia: '10', mes: 'MAR', anio: '2027' } para la fecha grande de la tarjeta. */
export function fechaGrande(iso: string): { dia: string; mes: string; anio: string } {
  const t = parse(iso);
  if (t === null) return { dia: '—', mes: '', anio: '' };
  const d = new Date(t);
  return { dia: String(d.getUTCDate()), mes: MESES[d.getUTCMonth()].toUpperCase(), anio: String(d.getUTCFullYear()) };
}

/** 'Hoy', 'Mañana' o 'Faltan N días'. */
export function textoFaltan(dias: number): string {
  if (dias <= 0) return 'Hoy';
  if (dias === 1) return 'Mañana';
  return `Faltan ${dias} días`;
}

export const ETIQUETA_URGENCIA: Record<Urgencia, string> = { ok: 'Con tiempo', pronto: 'Pronto', urgente: 'Urgente' };

export interface TipoMeta { etiqueta: string; pictograma: 'renta' | 'iva' | 'patente' | 'documento' | 'rimpe' | 'campana' }
export const META_TIPO: Record<TipoFecha, TipoMeta> = {
  renta: { etiqueta: 'Renta', pictograma: 'renta' },
  'iva-mensual': { etiqueta: 'IVA', pictograma: 'iva' },
  'iva-semestral': { etiqueta: 'IVA', pictograma: 'iva' },
  'rimpe-anual': { etiqueta: 'RIMPE', pictograma: 'rimpe' },
  patente: { etiqueta: 'Patente', pictograma: 'patente' },
  documento: { etiqueta: 'Documento', pictograma: 'documento' },
  'rimpe-3-anios': { etiqueta: 'RIMPE 3 años', pictograma: 'rimpe' },
  personalizada: { etiqueta: 'Mi recordatorio', pictograma: 'campana' },
};

/** Agrupa por urgencia conservando el orden por fecha. */
export function agruparPorUrgencia(fechas: FechaAgenda[]): Record<Urgencia, FechaAgenda[]> {
  const g: Record<Urgencia, FechaAgenda[]> = { urgente: [], pronto: [], ok: [] };
  for (const f of fechas) g[f.urgencia].push(f);
  return g;
}

export interface PuntoLinea { id: string; titulo: string; urgencia: Urgencia; dias: number; pos: number; carril: number }

/**
 * Escala de la línea de tiempo: solo fechas entre hoy y `horizonte` días.
 * pos = 0..100 (% del ancho). Si dos puntos quedan a menos de `separacion` %, el segundo baja de carril.
 */
export function escalaLineaTiempo(fechas: FechaAgenda[], horizonte = 90, separacion = 9, carriles = 3): PuntoLinea[] {
  const dentro = fechas.filter((f) => f.diasRestantes >= 0 && f.diasRestantes <= horizonte)
    .sort((a, b) => a.diasRestantes - b.diasRestantes);
  const ultimoPorCarril: number[] = [];
  return dentro.map((f) => {
    const pos = Math.round((f.diasRestantes / horizonte) * 1000) / 10;
    let carril = 0;
    while (carril < carriles - 1 && ultimoPorCarril[carril] !== undefined && pos - ultimoPorCarril[carril] < separacion) carril++;
    ultimoPorCarril[carril] = pos;
    return { id: f.id, titulo: f.titulo, urgencia: f.urgencia, dias: f.diasRestantes, pos, carril };
  });
}

/** Marcas de mes (hoy, +30, +60, +90 días) para el eje. */
export const marcasEje = (horizonte = 90) => [0, 30, 60, 90].filter((d) => d <= horizonte).map((d) => ({ dias: d, pos: (d / horizonte) * 100 }));

// ---------------- RIMPE 3 años ----------------

function sumarMeses(t: number, meses: number): number {
  const d = new Date(t);
  const total = d.getUTCFullYear() * 12 + d.getUTCMonth() + meses;
  const y = Math.floor(total / 12);
  const m = total - y * 12;
  const ultimo = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return Date.UTC(y, m, Math.min(d.getUTCDate(), ultimo));
}

export interface AvisoRimpe { meses: 6 | 3 | 1; pos: number; pasado: boolean; fecha: string }
export interface VistaRimpe {
  inicio: string; fin: string; totalMeses: 36;
  /** 0 a 100: cuánto de los 36 meses ya pasó. */
  pct: number;
  mesesRestantes: number;
  diasRestantes: number;
  terminado: boolean;
  avisos: AvisoRimpe[];
}

export function vistaRimpe(hoy: Date, inicioIso: string | undefined): VistaRimpe | null {
  const ini = inicioIso ? parse(inicioIso) : null;
  if (ini === null) return null;
  const h = Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  const fin = sumarMeses(ini, 36);
  const pct = Math.max(0, Math.min(100, ((h - ini) / (fin - ini)) * 100));
  const dias = Math.round((fin - h) / MS);
  const avisos = ([6, 3, 1] as const).map((m) => {
    const t = sumarMeses(fin, -m);
    return { meses: m, pos: (1 - m / 36) * 100, pasado: t < h, fecha: new Date(t).toISOString().slice(0, 10) };
  });
  return {
    inicio: new Date(ini).toISOString().slice(0, 10), fin: new Date(fin).toISOString().slice(0, 10), totalMeses: 36,
    pct, diasRestantes: dias, terminado: dias <= 0,
    mesesRestantes: Math.max(0, Math.round((36 * (100 - pct)) / 100)), avisos,
  };
}

// ---------------- Avisos con la app abierta ----------------

/** Fechas pronto/urgente que aún no se avisaron hoy. `avisadas` guarda claves `id@AAAA-MM-DD` (id y día de hoy). */
export function fechasParaAvisar(fechas: FechaAgenda[], avisadas: string[], hoy: string): FechaAgenda[] {
  const set = new Set(avisadas);
  return fechas.filter((f) => f.urgencia !== 'ok' && !set.has(`${f.id}@${hoy}`));
}
export const claveAviso = (f: FechaAgenda, hoy: string) => `${f.id}@${hoy}`;
export const textoAviso = (f: FechaAgenda) => `${f.titulo}: ${textoFaltan(f.diasRestantes).toLowerCase()}`;

/** Índice de un recordatorio propio a partir de su id ('documento-2' -> 2); null si no es propio. */
export function indiceRecordatorio(id: string): number | null {
  const m = /^(?:patente|documento|personalizada)-(\d+)$/.exec(id);
  return m ? Number(m[1]) : null;
}

/** Valida el formulario de recordatorio. */
export function validarRecordatorio(titulo: string, fecha: string, hoy: string): string | null {
  if (!titulo.trim()) return 'Escribe un nombre.';
  if (parse(fecha) === null) return 'Elige una fecha.';
  if (fecha < hoy) return 'La fecha ya pasó.';
  return null;
}
