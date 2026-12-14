export interface CalculadoraInfo {
  ruta: string;
  nombre: string;
  descripcion: string;
  icono: 'precio' | 'equilibrio' | 'flujo' | 'roi' | 'compras' | 'tributario';
}

/** Las 5 calculadoras disponibles hoy. Los niveles las referencian por ruta. */
export const CALCULADORAS: CalculadoraInfo[] = [
  { ruta: '/precio', nombre: 'Precio y margen', descripcion: 'Cuánto ganas realmente en cada venta.', icono: 'precio' },
  { ruta: '/equilibrio', nombre: 'Punto de equilibrio', descripcion: 'Cuántas unidades vender para no perder.', icono: 'equilibrio' },
  { ruta: '/flujo', nombre: 'Flujo de caja', descripcion: 'Cuánto efectivo tendrás mes a mes.', icono: 'flujo' },
  { ruta: '/roi', nombre: 'Retorno (ROI)', descripcion: 'En cuánto tiempo recuperas una inversión.', icono: 'roi' },
  { ruta: '/compras', nombre: 'Compras (OC)', descripcion: 'Cuánto pedir y cuándo reponer.', icono: 'compras' },
];

/** Otras herramientas que los niveles pueden enlazar (no van en el menú de calculadoras). */
const EXTRAS: CalculadoraInfo[] = [
  { ruta: '/tributario', nombre: 'Tributario', descripcion: 'IVA, obligaciones y checklist del SRI.', icono: 'tributario' },
];

export const calculadoraPorRuta = (ruta: string) => [...CALCULADORAS, ...EXTRAS].find((c) => c.ruta === ruta);
