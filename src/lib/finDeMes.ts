/** «Tu fin de mes»: una cifra y un siguiente paso. Sin React; se prueba aparte. */
import type { PerfilNegocio, ResultadoDependencia } from '../core';

export interface FinDeMes {
  etiqueta: string;
  /** null = todavía no hay datos. */
  cifra: number | null;
  paso: string;
  a: string;
}

export function finDeMesDependencia(sueldo: number, r: ResultadoDependencia | null): FinDeMes {
  if (!r || !(sueldo > 0)) return { etiqueta: 'Te llegan al mes', cifra: null, paso: 'Escribe tu sueldo', a: '/sueldo' };
  if (r.impuestoNeto > 0) return { etiqueta: 'Te llegan al mes', cifra: r.liquidoMensual, paso: `Aparta ${Math.ceil(r.impuestoNeto / 12)} dólares al mes para tu impuesto`, a: '/sueldo' };
  return { etiqueta: 'Te llegan al mes', cifra: r.liquidoMensual, paso: 'Revisa tus próximas fechas', a: '/agenda' };
}

export function finDeMesEmpresa(p: PerfilNegocio): FinDeMes {
  if (!(p.ventasMensuales > 0)) return { etiqueta: 'Te queda al mes', cifra: null, paso: 'Cuéntanos de tu negocio', a: '/diagnostico' };
  const utilidad = p.ventasMensuales - p.costoVentasMensual - p.costosFijosMensuales;
  if (utilidad < 0) return { etiqueta: 'Te queda al mes', cifra: utilidad, paso: 'Mira tu punto de equilibrio', a: '/equilibrio' };
  return { etiqueta: 'Te queda al mes', cifra: utilidad, paso: 'Proyecta tu caja de 12 meses', a: '/flujo' };
}
