/**
 * Parámetros tributarios EDITABLES (material educativo; confirmar en el SRI).
 * Los valores son ejemplos de referencia y el usuario debe confirmarlos con el SRI o un contador.
 */
export interface ParametrosTributarios {
  tasaIva: number;            // IVA general vigente (editable)
  regimen: 'rimpe_negocio_popular' | 'rimpe_emprendedor' | 'general';
  retencionFuentePct: number; // ejemplo genérico, varía por concepto
  /** Fecha de cierre del año fiscal (mes 1-12). */
  mesCierre: number;
  /** Noveno dígito del RUC determina el día de vencimiento (regla del SRI; verificar en calendario oficial). */
  novenoDigitoRuc: number;
}

export const PARAMETROS_POR_DEFECTO: ParametrosTributarios = {
  tasaIva: 0.15,
  regimen: 'rimpe_emprendedor',
  retencionFuentePct: 0.01,
  mesCierre: 12,
  novenoDigitoRuc: 1,
};

export const AVISO_EDUCATIVO =
  'Cuadre te enseña cómo salen tus números con las reglas del SRI. Las cifras cambian cada año: confírmalas en sri.gob.ec. «Por confirmar» marca lo que aún no hemos confirmado. Profundiza con una IA o un contador.';

/** Día de vencimiento de declaración mensual según noveno dígito del RUC (patrón general publicado por el SRI: 10,12,14,...28). Verificar en calendario oficial. */
export function diaVencimiento(noveno: number): number {
  const d = Number.isFinite(noveno) ? Math.max(0, Math.min(9, Math.trunc(noveno))) : 0;
  return d === 0 ? 28 : 10 + (d - 1) * 2;
}

export function ivaPorPagar(ventasSinIva: number, comprasSinIva: number, tasa: number) {
  const cobrado = ventasSinIva * tasa;
  const pagado = comprasSinIva * tasa;
  return { cobrado, pagado, saldo: cobrado - pagado };
}
