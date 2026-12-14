import { CALCULADORAS, calculadoraPorRuta, type CalculadoraInfo } from '../content/calculadoras';

/** Pantalla de sueldo e impuesto (ruta Relación de dependencia). */
export const SUELDO_INFO = { ruta: '/sueldo', nombre: 'Mi sueldo e impuesto', descripcion: 'Qué pasa con tu sueldo y cuándo empiezas a pagar.', icono: 'sueldo' as const };

/** Simulador de crédito (Produbanco, Pichincha, JEP). */
export const CREDITO_INFO = { ruta: '/credito', nombre: 'Simula tu crédito', descripcion: 'Cuota y costo total antes de pedir un préstamo.', icono: 'comision' as const };

/** Beneficios y préstamos ligados a tus aportes. */
export const APORTES_INFO = { ruta: '/aportes', nombre: 'Tus aportes al IESS', descripcion: 'Qué aportas, qué recibes y si calificas a un préstamo.', icono: 'familia' as const };

export type Herramienta = Omit<CalculadoraInfo, 'icono'> & { icono: CalculadoraInfo['icono'] | 'sueldo' | 'comision' | 'familia' };

/** Herramientas del menú: las calculadoras y la de sueldo. */
export const HERRAMIENTAS_MENU: Herramienta[] = [...CALCULADORAS, CREDITO_INFO, APORTES_INFO, SUELDO_INFO];

export const herramientaPorRuta = (ruta: string): Herramienta | undefined =>
  ruta === SUELDO_INFO.ruta ? SUELDO_INFO : ruta === CREDITO_INFO.ruta ? CREDITO_INFO : ruta === APORTES_INFO.ruta ? APORTES_INFO : calculadoraPorRuta(ruta);
