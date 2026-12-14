import type { ParametroNormativo } from '../content/ecuador/tipos';
import { fmtFecha, fmtMoneda, fmtNumero } from './format';

export function valorParametro(p: ParametroNormativo): string {
  if (p.valor === null || p.valor === '') return 'Por cargar';
  if (typeof p.valor === 'string') return p.unidad === 'fecha' ? fmtFecha(p.valor) : p.valor;
  switch (p.unidad) {
    case 'USD': return fmtMoneda(p.valor);
    case '%': return `${fmtNumero(p.valor)} %`;
    case 'dias': return `${fmtNumero(p.valor)} días`;
    default: return fmtNumero(p.valor);
  }
}
