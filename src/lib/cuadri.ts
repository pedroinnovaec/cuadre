/**
 * Cuadri, el asistente de Cuadre. Consejos breves por REGLAS (no es IA): frases de 12 palabras o menos.
 * Los umbrales son reglas prácticas de enseñanza, no normas del SRI. Cada función devuelve null si no hay nada que decir.
 */
export const MAX_PALABRAS_CONSEJO = 12;
/** Regla práctica: una cuota sana no pasa de ~35 % del ingreso. */
export const LIMITE_CUOTA = 0.35;

export const palabras = (t: string) => t.trim().split(/\s+/).filter(Boolean).length;

export function consejoCuota(cuota: number, ingresoMensual: number): string | null {
  if (!(cuota > 0) || !(ingresoMensual > 0)) return null;
  const r = cuota / ingresoMensual;
  if (r > LIMITE_CUOTA) return 'Tu cuota pasa del 35 % de tu ingreso. Cuidado.';
  if (r > 0.25) return 'Tu cuota ya pesa. Intenta no pasar del 35 %.';
  return 'Tu cuota se ve cómoda frente a tu ingreso.';
}

export function consejoSueldo(d: { sueldo: number; gastosAnuales: number; tope: number; declara: boolean }): string | null {
  if (!(d.sueldo > 0)) return 'Escribe tu sueldo y te cuento qué pasa.';
  if (d.tope > 0 && d.gastosAnuales > d.tope) return 'Tus gastos pasan el tope: el exceso no rebaja impuesto.';
  if (d.declara && d.gastosAnuales === 0) return 'Anota tus gastos personales: pueden bajar tu impuesto.';
  return 'Guarda tus facturas de gastos: son tu respaldo.';
}

export function consejoDosIngresos(d: { variableAnual: number; promedio: number; mesBajo: number; declara: boolean }): string | null {
  if (!(d.variableAnual > 0)) return 'Anota tus meses variables para ver el año completo.';
  if (d.promedio > 0 && d.mesBajo < d.promedio * 0.5) return 'Tu mes bajo es muy bajo: planea con él.';
  return d.declara ? 'Con dos ingresos, revisa tus fechas de declaración.' : 'Planea tus gastos con el mes bajo, no el alto.';
}

export function consejoRegimen(d: { ventasAnuales: number; margenAlTope: number | null; proximoTope: number | null }): string | null {
  if (!(d.ventasAnuales > 0)) return null;
  if (d.margenAlTope === null || d.proximoTope === null) return 'Estás en el último escalón: un contador te ayuda.';
  if (d.margenAlTope < d.proximoTope * 0.1) return 'Estás cerca del tope: prepara tu cambio de régimen.';
  return 'Tienes espacio antes del siguiente tope.';
}

export function consejoMesBajo(d: { cubre: boolean | null; mesesColchon: number | null }): string | null {
  if (d.cubre === null) return null;
  if (d.cubre) return 'En tu mes bajo cubres tus costos fijos. Bien.';
  if (d.mesesColchon !== null && d.mesesColchon < 3) return 'Tu colchón aguanta menos de 3 meses bajos.';
  return 'En el mes bajo no cubres costos: guarda un colchón.';
}

export function consejoColchon(dias: number | null): string | null {
  if (dias === null) return null;
  if (dias < 30) return 'Tu efectivo dura menos de 30 días. Apunta a 60.';
  if (dias < 60) return 'Vas bien: apunta a un colchón de 60 días.';
  return 'Buen colchón. Sigue guardando un poco cada mes.';
}

export function consejoMargen(margen: number | null): string | null {
  if (margen === null || !Number.isFinite(margen)) return null;
  if (margen <= 0) return 'Vendes a pérdida: sube el precio o baja el costo.';
  if (margen < 0.2) return 'Tu margen es corto: un imprevisto te deja sin ganancia.';
  return 'Buen margen: protégelo al cambiar tus precios.';
}
