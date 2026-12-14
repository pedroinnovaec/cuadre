/**
 * Motor de cálculo de Mate Financiera. Módulo puro: sin React, sin DOM.
 * Todas las funciones devuelven números y NUNCA lanzan por división entre cero:
 * devuelven `null` cuando el cálculo no tiene sentido (el UI explica por qué).
 */

export type Estado = 'bien' | 'atencion' | 'peligro';

export interface Alerta {
  estado: Estado;
  titulo: string;
  accion: string;
}

const div = (a: number, b: number): number | null => (b === 0 || !Number.isFinite(b) ? null : a / b);

/** Margen BRUTO sobre el precio de venta: (precio - costo) / precio. Nunca supera 100%. */
export function margenBruto(precio: number, costo: number): number | null {
  return div(precio - costo, precio);
}

/** Margen SOBRE COSTO (markup): (precio - costo) / costo. Puede superar 100%. */
export function margenSobreCosto(precio: number, costo: number): number | null {
  return div(precio - costo, costo);
}

/** Precio para lograr un margen bruto objetivo (ej. 0.4 = 40% de cada venta). */
export function precioParaMargenBruto(costo: number, margenObjetivo: number): number | null {
  return margenObjetivo >= 1 ? null : div(costo, 1 - margenObjetivo);
}

/** Precio aplicando un markup sobre el costo (ej. 0.5 = costo + 50%). */
export function precioParaMarkup(costo: number, markup: number): number {
  return costo * (1 + markup);
}

export interface PrecioInput {
  costoUnitario: number;
  /** Otros costos variables por unidad (empaque, comisión de pago, transporte). */
  otrosVariablesUnitarios?: number;
  precio: number;
  /** IVA vigente (editable). Se asume que el precio que ingresas NO incluye IVA. */
  tasaIva?: number;
  /** Comisión porcentual (ej. tarjeta, delivery) sobre el precio, 0.05 = 5%. */
  comisionPct?: number;
}

export interface PrecioResultado {
  costoRealUnitario: number;
  utilidadUnitaria: number;
  margenBruto: number | null;
  margenSobreCosto: number | null;
  precioConIva: number;
  alerta: Alerta;
}

export function analizarPrecio(i: PrecioInput): PrecioResultado {
  const comision = i.precio * (i.comisionPct ?? 0);
  const costoReal = i.costoUnitario + (i.otrosVariablesUnitarios ?? 0) + comision;
  const utilidad = i.precio - costoReal;
  const mb = margenBruto(i.precio, costoReal);
  const mc = margenSobreCosto(i.precio, costoReal);
  let alerta: Alerta;
  if (utilidad <= 0) {
    alerta = { estado: 'peligro', titulo: 'Estás vendiendo sin ganar (o perdiendo)', accion: 'Sube el precio o baja el costo. Con este precio cada venta te resta dinero.' };
  } else if ((mb ?? 0) < 0.25) {
    alerta = { estado: 'atencion', titulo: 'Margen justo', accion: 'Ganas poco por venta. Recuerda que aún debes pagar arriendo, sueldos y servicios con ese margen.' };
  } else {
    alerta = { estado: 'bien', titulo: 'Buen margen por venta', accion: 'Ahora verifica que las ventas alcancen para cubrir tus costos fijos (punto de equilibrio).' };
  }
  return {
    costoRealUnitario: costoReal,
    utilidadUnitaria: utilidad,
    margenBruto: mb,
    margenSobreCosto: mc,
    precioConIva: i.precio * (1 + (i.tasaIva ?? 0)),
    alerta,
  };
}

export interface EquilibrioInput {
  costosFijosMensuales: number;
  precio: number;
  costoVariableUnitario: number;
  /** Ventas mensuales actuales/estimadas en unidades (opcional, para comparar). */
  ventasEstimadasUnidades?: number;
}

export interface EquilibrioResultado {
  contribucionUnitaria: number;
  unidadesEquilibrio: number | null;
  ventasEquilibrio: number | null;
  /** Qué tan por encima del equilibrio estás: (ventas - equilibrio)/ventas. */
  margenSeguridad: number | null;
  utilidadEstimada: number | null;
  alerta: Alerta;
}

export function puntoEquilibrio(i: EquilibrioInput): EquilibrioResultado {
  const contrib = i.precio - i.costoVariableUnitario;
  const unidades = contrib > 0 ? Math.ceil(i.costosFijosMensuales / contrib) : null;
  const ventasEq = unidades === null ? null : unidades * i.precio;
  let margenSeg: number | null = null;
  let utilidad: number | null = null;
  if (i.ventasEstimadasUnidades !== undefined) {
    utilidad = i.ventasEstimadasUnidades * contrib - i.costosFijosMensuales;
    margenSeg = unidades === null ? null : div(i.ventasEstimadasUnidades - unidades, i.ventasEstimadasUnidades);
  }
  let alerta: Alerta;
  if (unidades === null) {
    alerta = { estado: 'peligro', titulo: 'Nunca llegarás al equilibrio con este precio', accion: 'El precio no cubre ni el costo variable. Corrige el precio primero.' };
  } else if (i.ventasEstimadasUnidades === undefined) {
    alerta = { estado: 'atencion', titulo: `Necesitas vender ${unidades} unidades al mes`, accion: 'Compara ese número con lo que realmente vendes hoy.' };
  } else if (i.ventasEstimadasUnidades < unidades) {
    alerta = { estado: 'peligro', titulo: 'Vendes menos que tu punto de equilibrio', accion: `Te faltan ${unidades - i.ventasEstimadasUnidades} unidades al mes. Sube ventas, sube precio o reduce costos fijos.` };
  } else if ((margenSeg ?? 0) < 0.15) {
    alerta = { estado: 'atencion', titulo: 'Estás apenas sobre el equilibrio', accion: 'Un mes flojo te dejaría en pérdida. Busca un colchón de al menos 15–20%.' };
  } else {
    alerta = { estado: 'bien', titulo: 'Superas tu punto de equilibrio con colchón', accion: 'Cuida que costos fijos no crezcan más rápido que tus ventas.' };
  }
  return { contribucionUnitaria: contrib, unidadesEquilibrio: unidades, ventasEquilibrio: ventasEq, margenSeguridad: margenSeg, utilidadEstimada: utilidad, alerta };
}

export interface FlujoInput {
  efectivoInicial: number;
  /** Ingresos que realmente se cobran en el mes (no lo vendido a crédito sin cobrar). */
  ingresosMensuales: number;
  egresosMensuales: number;
  meses?: number;
  /** Variación mensual de ingresos, ej. 0.03 = crece 3% cada mes. */
  crecimientoIngresos?: number;
}

export interface FlujoMes {
  mes: number;
  ingresos: number;
  egresos: number;
  saldo: number;
}

export interface FlujoResultado {
  proyeccion: FlujoMes[];
  flujoNetoMensual: number;
  /** Días que sobrevives con tu efectivo si dejas de vender (solo gastos). null si egresos = 0. */
  diasSupervivencia: number | null;
  /** Mes en que el saldo se vuelve negativo, o null si no ocurre en el horizonte. */
  mesQuiebre: number | null;
  alerta: Alerta;
}

export function flujoCaja(i: FlujoInput): FlujoResultado {
  const meses = i.meses ?? 6;
  const g = i.crecimientoIngresos ?? 0;
  const proyeccion: FlujoMes[] = [];
  let saldo = i.efectivoInicial;
  let quiebre: number | null = null;
  for (let m = 1; m <= meses; m++) {
    const ing = i.ingresosMensuales * Math.pow(1 + g, m - 1);
    saldo = saldo + ing - i.egresosMensuales;
    if (saldo < 0 && quiebre === null) quiebre = m;
    proyeccion.push({ mes: m, ingresos: ing, egresos: i.egresosMensuales, saldo });
  }
  const dias = div(i.efectivoInicial, i.egresosMensuales / 30);
  const neto = i.ingresosMensuales - i.egresosMensuales;
  let alerta: Alerta;
  if (quiebre !== null) {
    alerta = { estado: 'peligro', titulo: `Te quedas sin efectivo en el mes ${quiebre}`, accion: 'Reduce egresos, acelera cobros, negocia plazos con proveedores o busca capital antes de ese mes.' };
  } else if (dias !== null && dias < 30) {
    alerta = { estado: 'atencion', titulo: `Tu efectivo cubre solo ${Math.floor(dias)} días de gastos`, accion: 'Apunta a un colchón de 30–60 días de gastos fijos.' };
  } else {
    alerta = { estado: 'bien', titulo: 'Tu caja se sostiene en el horizonte', accion: 'Mantén el colchón y revisa el flujo cada semana.' };
  }
  return { proyeccion, flujoNetoMensual: neto, diasSupervivencia: dias, mesQuiebre: quiebre, alerta };
}

export interface RoiInput {
  inversion: number;
  /** Ganancia/ingreso adicional atribuible a la inversión durante el periodo. */
  retornoTotal: number;
  /** Duración en meses, para calcular recuperación. */
  mesesPeriodo?: number;
}

export interface RoiResultado {
  gananciaNeta: number;
  roi: number | null;
  /** Meses para recuperar la inversión según el ritmo del periodo. */
  mesesRecuperacion: number | null;
  alerta: Alerta;
}

export function roi(i: RoiInput): RoiResultado {
  const neta = i.retornoTotal - i.inversion;
  const r = div(neta, i.inversion);
  const mensual = i.mesesPeriodo ? div(i.retornoTotal, i.mesesPeriodo) : null;
  const rec = mensual && mensual > 0 ? i.inversion / mensual : null;
  let alerta: Alerta;
  if (r === null) alerta = { estado: 'atencion', titulo: 'Ingresa una inversión mayor a cero', accion: 'Sin inversión no hay retorno que medir.' };
  else if (r < 0) alerta = { estado: 'peligro', titulo: 'Esta inversión no se recupera', accion: 'Por cada dólar puesto recuperas menos de uno. Revisa supuestos antes de gastar.' };
  else if (r < 0.2) alerta = { estado: 'atencion', titulo: 'Retorno bajo', accion: 'Compara con alternativas: ¿ese dinero rendiría más en inventario que rota rápido?' };
  else alerta = { estado: 'bien', titulo: 'Inversión rentable según tus supuestos', accion: 'Valida los supuestos con una prueba pequeña antes de invertir todo.' };
  return { gananciaNeta: neta, roi: r, mesesRecuperacion: rec, alerta };
}

export interface OcInput {
  demandaDiaria: number;
  diasEntregaProveedor: number;
  /** Días de stock extra de seguridad. */
  diasSeguridad: number;
  stockActual: number;
  costoUnitario: number;
  /** Cada cuántos días piensas comprar (ciclo de compra). */
  diasCiclo: number;
  /** Compra mínima del proveedor (opcional). */
  minimoProveedor?: number;
  /** Costo de transporte/gestión fijo por pedido. */
  costoFijoPedido?: number;
}

export interface OcResultado {
  stockSeguridad: number;
  puntoReorden: number;
  cantidadSugerida: number;
  costoTotalOc: number;
  costoUnitarioPuesto: number;
  diasCoberturaActual: number | null;
  debePedirYa: boolean;
  alerta: Alerta;
}

export function ordenDeCompra(i: OcInput): OcResultado {
  const seg = Math.ceil(i.demandaDiaria * i.diasSeguridad);
  const reorden = Math.ceil(i.demandaDiaria * i.diasEntregaProveedor) + seg;
  const objetivo = Math.ceil(i.demandaDiaria * (i.diasCiclo + i.diasEntregaProveedor)) + seg;
  let cantidad = Math.max(0, objetivo - i.stockActual);
  if (cantidad > 0 && i.minimoProveedor) cantidad = Math.max(cantidad, i.minimoProveedor);
  const costoTotal = cantidad * i.costoUnitario + (i.costoFijoPedido ?? 0);
  const unitPuesto = cantidad > 0 ? costoTotal / cantidad : i.costoUnitario;
  const cobertura = div(i.stockActual, i.demandaDiaria);
  const debe = i.stockActual <= reorden;
  let alerta: Alerta;
  if (cobertura !== null && cobertura < i.diasEntregaProveedor) {
    alerta = { estado: 'peligro', titulo: 'Te quedarás sin producto antes de que llegue el pedido', accion: 'Pide hoy, y si puedes consigue un proveedor alterno para este pedido.' };
  } else if (debe) {
    alerta = { estado: 'atencion', titulo: 'Ya llegaste al punto de reorden', accion: 'Haz la orden de compra ahora para no quedarte sin stock.' };
  } else {
    alerta = { estado: 'bien', titulo: 'Stock suficiente por ahora', accion: 'Revisa de nuevo cuando llegues a tu punto de reorden.' };
  }
  return { stockSeguridad: seg, puntoReorden: reorden, cantidadSugerida: cantidad, costoTotalOc: costoTotal, costoUnitarioPuesto: unitPuesto, diasCoberturaActual: cobertura, debePedirYa: debe, alerta };
}

/** Rotación de inventario y días de inventario: cuánto tiempo "duerme" tu dinero en bodega. */
export function rotacionInventario(costoVentasPeriodo: number, inventarioPromedio: number, diasPeriodo = 30) {
  const rot = div(costoVentasPeriodo, inventarioPromedio);
  const dias = rot === null || rot === 0 ? null : diasPeriodo / rot;
  return { rotacion: rot, diasInventario: dias };
}
