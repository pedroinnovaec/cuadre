/**
 * Cuadri Decide: respuestas por REGLAS a partir de tus números (sin IA externa) y, si conectas
 * tu propia IA (una dirección https tuya), la pregunta se envía allí. Sin dirección, nada sale del teléfono.
 */
import { LIMITE_CUOTA } from './cuadri';

export interface ContextoAsesor { sueldo: number; nivel: number | null; cuotaPct: number | null }
export interface Respuesta { texto: string; ir?: { ruta: string; etiqueta: string } }

const norm = (t: string) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const tiene = (t: string, ...ps: string[]) => ps.some((p) => t.includes(p));

export function responderLocal(pregunta: string, c: ContextoAsesor): Respuesta {
  const t = norm(pregunta);
  if (!t.trim()) return { texto: 'Escribe tu pregunta. Por ejemplo: «¿Me conviene pedir un préstamo?».' };
  if (tiene(t, 'hipotec', 'casa', 'vivienda')) return { texto: 'Para vivienda mira el hipotecario del BIESS: pide aportes mínimos. Simula la cuota y cuida que no pase del 35 % de tu ingreso.', ir: { ruta: '/credito', etiqueta: 'Simular crédito' } };
  if (tiene(t, 'prestamo', 'credito', 'deuda', 'quirograf', 'cuota', 'endeud')) {
    const peso = c.cuotaPct === null ? '' : ` Con lo que me diste, tu cuota pesa ${Math.round(c.cuotaPct)} % de tu ingreso.`;
    return { texto: `Regla práctica: la suma de tus cuotas no debe pasar del ${Math.round(LIMITE_CUOTA * 100)} % de tu ingreso.${peso} Compara la tasa y el costo total.`, ir: { ruta: '/decide', etiqueta: 'Decidir un préstamo' } };
  }
  if (tiene(t, 'iess', 'aporte', 'jubil', 'cesant', 'reserva')) return { texto: 'Tus aportes te dan salud, fondos de reserva, cesantía, jubilación y acceso a préstamos del BIESS. Mira cuántos aportes llevas.', ir: { ruta: '/aportes', etiqueta: 'Ver mis aportes' } };
  if (tiene(t, 'renta', 'impuesto', 'sueldo', 'declar')) return { texto: c.sueldo > 0 ? `Con tu sueldo de $${c.sueldo} estás en el nivel ${c.nivel ?? '—'}. Mira cuánto te toca y cuándo declarar.` : 'Escribe tu sueldo y te digo en qué nivel estás y cuándo declarar.', ir: { ruta: '/sueldo', etiqueta: 'Mi sueldo' } };
  if (tiene(t, 'ahorr', 'invert')) return { texto: 'Compara tasas: si debes a una tasa más alta que lo que te rinde ahorrar, conviene pagar la deuda primero.', ir: { ruta: '/decide', etiqueta: 'Deuda o ahorro' } };
  if (tiene(t, 'rimpe', 'ruc', 'ventas', 'negocio', 'patente')) return { texto: 'Tu régimen depende de tus ventas anuales y tu actividad. Revisa tus fechas y obligaciones.', ir: { ruta: '/tributario', etiqueta: 'Obligaciones' } };
  return { texto: 'Aún no sé responder eso con mis reglas. Copia tu pregunta con tus números y pídesela a tu IA.' };
}

/** Texto listo para pegar en tu IA, con tus números y el tono de academia. */
export function armarPregunta(pregunta: string, c: ContextoAsesor): string {
  const datos = [c.sueldo > 0 ? `Sueldo mensual: $${c.sueldo}` : null, c.nivel !== null && c.sueldo > 0 ? `Nivel Cuadre: ${c.nivel}` : null].filter(Boolean).join('. ');
  return `Soy emprendedor/a en Ecuador. ${datos ? datos + '. ' : ''}Pregunta: ${pregunta.trim()}\nExplícame paso a paso con matemática sencilla y ejemplos, según normas del SRI e IESS, y dime qué debo confirmar.`;
}

export type ResultadoIa = { ok: true; texto: string } | { ok: false; motivo: string };

export const urlIaValida = (u: string): boolean => {
  try { const x = new URL(u); return x.protocol === 'https:'; } catch { return false; }
};

/** Envía la pregunta a LA IA QUE TÚ conectaste (POST JSON {pregunta, contexto} → {respuesta}). */
export async function preguntarIa(url: string, pregunta: string, c: ContextoAsesor, f: typeof fetch = fetch): Promise<ResultadoIa> {
  if (!urlIaValida(url)) return { ok: false, motivo: 'La dirección debe empezar con https://' };
  try {
    const ctl = new AbortController();
    const id = setTimeout(() => ctl.abort(), 20000);
    const r = await f(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pregunta, contexto: c }), signal: ctl.signal });
    clearTimeout(id);
    if (!r.ok) return { ok: false, motivo: `Tu IA respondió con error ${r.status}.` };
    const j: unknown = await r.json();
    const t = typeof j === 'object' && j !== null && 'respuesta' in j ? (j as { respuesta: unknown }).respuesta : null;
    return typeof t === 'string' && t.trim() ? { ok: true, texto: t.slice(0, 4000) } : { ok: false, motivo: 'Tu IA no devolvió «respuesta».' };
  } catch {
    return { ok: false, motivo: 'No pude conectar con tu IA.' };
  }
}
