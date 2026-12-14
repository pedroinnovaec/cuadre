import { puntoEquilibrio, flujoCaja, margenBruto, type Alerta, type Estado } from './formulas';

export interface PerfilNegocio {
  nombre: string;
  ventasMensuales: number;          // $ cobrados por mes
  costoVentasMensual: number;       // $ de lo que cuesta lo vendido (costo variable total)
  costosFijosMensuales: number;     // $ arriendo, sueldos, servicios
  efectivoDisponible: number;       // $ en caja y bancos
  inventarioValor: number;          // $ en bodega a costo
  precioPromedio: number;           // $ por unidad
  costoVariableUnitario: number;    // $ por unidad
}

export interface Indicador { clave: string; etiqueta: string; valor: number | null; formato: 'moneda' | 'porcentaje' | 'dias' | 'unidades'; alerta: Alerta }

const peor = (a: Estado, b: Estado): Estado => (a === 'peligro' || b === 'peligro' ? 'peligro' : a === 'atencion' || b === 'atencion' ? 'atencion' : 'bien');

export function diagnostico(p: PerfilNegocio) {
  const mb = margenBruto(p.ventasMensuales, p.costoVentasMensual);
  const unidades = p.precioPromedio > 0 ? Math.round(p.ventasMensuales / p.precioPromedio) : 0;
  const eq = puntoEquilibrio({ costosFijosMensuales: p.costosFijosMensuales, precio: p.precioPromedio, costoVariableUnitario: p.costoVariableUnitario, ventasEstimadasUnidades: unidades });
  const egresos = p.costoVentasMensual + p.costosFijosMensuales;
  const flujo = flujoCaja({ efectivoInicial: p.efectivoDisponible, ingresosMensuales: p.ventasMensuales, egresosMensuales: egresos });
  const utilidad = p.ventasMensuales - egresos;
  const indicadores: Indicador[] = [
    { clave: 'margen', etiqueta: 'Margen bruto', valor: mb, formato: 'porcentaje', alerta: mb !== null && mb >= 0.3 ? { estado: 'bien', titulo: 'Margen saludable', accion: 'Sigue vigilando tus costos de compra.' } : mb !== null && mb > 0 ? { estado: 'atencion', titulo: 'Margen ajustado', accion: 'Revisa precios y costos de proveedores.' } : { estado: 'peligro', titulo: 'Sin margen', accion: 'Tus ventas no cubren lo que cuesta producirlas.' } },
    { clave: 'equilibrio', etiqueta: 'Punto de equilibrio (unid./mes)', valor: eq.unidadesEquilibrio, formato: 'unidades', alerta: eq.alerta },
    { clave: 'utilidad', etiqueta: 'Utilidad mensual estimada', valor: utilidad, formato: 'moneda', alerta: utilidad > 0 ? { estado: 'bien', titulo: 'Ganas dinero al mes', accion: 'Separa una parte como colchón.' } : { estado: 'peligro', titulo: 'Pierdes dinero al mes', accion: 'Mira tu punto de equilibrio y tus costos fijos.' } },
    { clave: 'supervivencia', etiqueta: 'Días de supervivencia', valor: flujo.diasSupervivencia, formato: 'dias', alerta: flujo.alerta },
  ];
  const estadoGeneral = indicadores.map((i) => i.alerta.estado).reduce(peor, 'bien' as Estado);
  return { indicadores, estadoGeneral, utilidad, equilibrio: eq, flujo };
}
