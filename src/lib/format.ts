const moneda = new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 });
const monedaEntera = new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const numero = new Intl.NumberFormat('es-EC', { maximumFractionDigits: 1 });
const porcentaje = new Intl.NumberFormat('es-EC', { style: 'percent', maximumFractionDigits: 1 });

export const fmtMoneda = (n: number | null | undefined, entera = false) =>
  n === null || n === undefined || !Number.isFinite(n) ? '—' : (entera ? monedaEntera : moneda).format(n);
export const fmtNumero = (n: number | null | undefined) =>
  n === null || n === undefined || !Number.isFinite(n) ? '—' : numero.format(n);
export const fmtPorcentaje = (n: number | null | undefined) =>
  n === null || n === undefined || !Number.isFinite(n) ? '—' : porcentaje.format(n);
export const fmtDias = (n: number | null | undefined) =>
  n === null || n === undefined || !Number.isFinite(n) ? '—' : `${numero.format(n)} días`;

/** 'AAAA-MM-DD' -> '5 de marzo de 2025'. Devuelve '—' si no hay fecha. */
export function fmtFecha(iso: string | null | undefined): string {
  if (!iso) return '—';
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat('es-EC', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
}

/** Porcentaje con hasta 2 decimales (9,45 %), para tasas normativas. */
export const fmtTasa = (n: number) => `${new Intl.NumberFormat('es-EC', { maximumFractionDigits: 2 }).format(n * 100)} %`;
