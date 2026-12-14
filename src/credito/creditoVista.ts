/** Lógica pura de la pantalla Crédito: ofertas, barra capital/intereses, semáforo y consejos de Cuadri (por reglas, sin IA). */
import { compararOfertas, relacionCuotaIngreso, tablaAmortizacion, type NivelCarga, type OfertaCredito, type ResultadoOferta } from '../core/bancos';
import type { EntidadFinanciera, ProductoCredito } from '../content/ecuador/bancos';

/** Rangos de los deslizadores: son límites de pantalla, no normas ni políticas de ninguna entidad. */
export const RANGO_MONTO = { min: 500, max: 50000, paso: 100 };
export const RANGO_PLAZO = { min: 6, max: 120, paso: 1 };

export interface FormOferta {
  entidadId: string;
  productoId: string;
  /** Texto de la tasa en % (ej. '22,05'). Vacío = sin tasa. */
  tasaTexto: string;
  meses: number;
  /** Comisiones o seguros de una sola vez (opcional). */
  gastos: number;
}

export const clamp = (x: number, min: number, max: number) => Math.min(max, Math.max(min, x));

/** '22,05' o '22.05' -> 0.2205; null si no es un número válido y positivo. */
export function tasaDeTexto(t: string): number | null {
  const n = Number(String(t).trim().replace(',', '.'));
  return Number.isFinite(n) && n > 0 && n < 1000 ? n / 100 : null;
}
/** 0.2205 -> '22,05' (para precargar el campo). */
export const textoDeTasa = (tea: number | null) => (tea === null ? '' : String(Math.round(tea * 10000) / 100).replace('.', ','));

export function productoDe(entidades: EntidadFinanciera[], entidadId: string, productoId?: string): { entidad: EntidadFinanciera; producto: ProductoCredito } {
  const entidad = entidades.find((e) => e.id === entidadId) ?? entidades[0];
  const producto = entidad.productos.find((p) => p.id === productoId) ?? entidad.productos[0];
  return { entidad, producto };
}

/** Oferta inicial para una entidad: primer producto y su tasa precargada. */
export function ofertaInicial(entidades: EntidadFinanciera[], entidadId: string, meses = 36): FormOferta {
  const { entidad, producto } = productoDe(entidades, entidadId);
  return { entidadId: entidad.id, productoId: producto.id, tasaTexto: textoDeTasa(producto.tasaEfectivaAnual.valor), meses, gastos: 0 };
}

/** Advertencia que va junto a la tasa de un producto «tope BCE» (≤ 8 palabras). */
export const AVISO_TOPE_BCE = 'Tope BCE, no la tasa del banco.';

/** Mensaje sobre la tasa (≤ 12 palabras) según el tipo de producto. */
export function mensajeTasa(p: ProductoCredito, tasaTexto: string): string | null {
  if (tasaDeTexto(tasaTexto) === null) return 'Pídela al banco: «tasa efectiva anual».';
  if (p.tipoTasa === 'tope BCE') return AVISO_TOPE_BCE;
  return null;
}

/** Convierte el formulario en OfertaCredito; null si falta la tasa o los datos no sirven. */
export function prepararOferta(entidades: EntidadFinanciera[], f: FormOferta, monto: number, etiqueta = ''): OfertaCredito | null {
  const tea = tasaDeTexto(f.tasaTexto);
  if (tea === null || !(monto > 0) || !(f.meses > 0)) return null;
  const { entidad, producto } = productoDe(entidades, f.entidadId, f.productoId);
  return { nombre: `${etiqueta}${etiqueta ? ' · ' : ''}${entidad.nombre} · ${producto.nombre}`, monto, tasaEfectivaAnual: tea, meses: Math.round(f.meses), gastosIniciales: f.gastos > 0 ? f.gastos : 0 };
}

/** Prepara 1 o 2 ofertas y marca la más barata solo si hay 2 válidas. */
export function prepararOfertas(entidades: EntidadFinanciera[], formas: FormOferta[], monto: number): (ResultadoOferta & { oferta: OfertaCredito; indice: number })[] {
  const etiquetas = ['A', 'B'];
  const validas = formas.map((f, i) => ({ o: prepararOferta(entidades, f, monto, formas.length > 1 ? `Oferta ${etiquetas[i]}` : ''), i })).filter((x): x is { o: OfertaCredito; i: number } => x.o !== null);
  const res = compararOfertas(validas.map((v) => v.o));
  return res.map((r, k) => ({ ...r, esLaMasBarata: validas.length > 1 && r.esLaMasBarata, oferta: validas[k].o, indice: validas[k].i }));
}

/** Partes de la barra capital vs intereses (en %, suman 100). */
export function barraCapitalInteres(capital: number, intereses: number, gastos = 0): { capital: number; intereses: number; gastos: number } {
  const total = capital + intereses + gastos;
  if (!(total > 0)) return { capital: 100, intereses: 0, gastos: 0 };
  const i = Math.round((intereses / total) * 1000) / 10;
  const g = Math.round((gastos / total) * 1000) / 10;
  return { capital: Math.round((100 - i - g) * 10) / 10, intereses: i, gastos: g };
}

export type EstadoCarga = NivelCarga | 'sin-ingreso';
export interface Semaforo { estado: EstadoCarga; porcentaje: number | null; texto: string; icono: 'check' | 'alerta' | 'peligro' | 'info'; tono: 'bien' | 'atencion' | 'peligro' | 'neutro' }

export function semaforoCuota(cuota: number, ingreso: number): Semaforo {
  if (!(ingreso > 0)) return { estado: 'sin-ingreso', porcentaje: null, texto: 'Sin ingreso', icono: 'info', tono: 'neutro' };
  const r = relacionCuotaIngreso(cuota, ingreso);
  const m = {
    comodo: { texto: 'Cómoda', icono: 'check', tono: 'bien' },
    ajustado: { texto: 'Ajustada', icono: 'alerta', tono: 'atencion' },
    riesgoso: { texto: 'Riesgosa', icono: 'peligro', tono: 'peligro' },
  } as const;
  return { estado: r.nivel, porcentaje: r.porcentaje, ...m[r.nivel] };
}

/** Consejos de Cuadri: reglas fijas, ≤ 12 palabras, no son IA. */
export const CONSEJOS_CUADRI: Record<EstadoCarga, string> = {
  'sin-ingreso': 'Escribe tu ingreso.',
  comodo: 'Buen margen. Guarda un colchón.',
  ajustado: 'Exigente: menos monto o más plazo.',
  riesgoso: 'Muy alta: baja el monto.',
};
export const consejoCuadri = (s: Semaforo) => CONSEJOS_CUADRI[s.estado];

/** Resumen de la amortización: totales por año para una vista corta. */
export const filasAmortizacion = (oferta: OfertaCredito) => tablaAmortizacion(oferta.monto, oferta.tasaEfectivaAnual, oferta.meses);

/** '36 meses (3 años)'. */
export function textoPlazo(meses: number): string {
  const a = Math.floor(meses / 12), m = meses % 12;
  if (meses < 12) return `${meses} meses`;
  const anios = `${a} ${a === 1 ? 'año' : 'años'}`;
  return m === 0 ? `${meses} meses (${anios})` : `${meses} meses (${anios} y ${m} ${m === 1 ? 'mes' : 'meses'})`;
}
