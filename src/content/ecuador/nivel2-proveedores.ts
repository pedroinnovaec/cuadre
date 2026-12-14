import { LECCIONES } from '../lecciones';
import type { Leccion } from '../tipos';
import type { Nivel } from './tipos';

const porId = (id: string): Leccion => {
  const leccion = LECCIONES.find((l) => l.id === id);
  if (!leccion) throw new Error(`Lección no encontrada: ${id}`);
  return leccion;
};

// BORRADOR: lección nueva, revisar antes de publicar.
const prontoPagoTasa: Leccion = {
  id: 'pronto-pago-tasa',
  titulo: 'Pronto pago: el descuento como tasa de interés',
  minutos: 3,
  analogia:
    'Si el proveedor descuenta por pagar hoy en vez de dentro de un mes, ese descuento funciona como un interés que te pagan.',
  pasos: [
    'El descuento tiene dos partes: cuánto pagas hoy y cuánto pagarías al final del plazo.',
    'Lo que ahorras es la diferencia entre esos dos montos. Lo que adelantas es lo que pagas hoy.',
    'Tasa aproximada anual = (descuento ÷ monto que pagas hoy) × (360 ÷ días que adelantas).',
    'Si esa tasa supera lo que te costaría un préstamo, conviene pagar pronto.',
    'Antes de pagar, revisa que tu caja alcance para sueldos y pagos de la semana.',
  ],
  miniCaso: {
    situacion:
      'Un proveedor de empaques en Quito cobra USD 100,00 con 30 días de plazo, o USD 98,00 si el dueño paga hoy. El dueño tiene esa plata en caja sin otro uso.',
    pregunta: '¿Qué tasa anual implica el descuento y conviene pagar hoy?',
    respuesta:
      'Descuento: USD 2,00 sobre los USD 98,00 que pagaría hoy. Adelanta 30 días. Tasa aproximada: (2 ÷ 98) × (360 ÷ 30) = 24,5 % anual. Si la caja puede esperar sin problema, pagar hoy rinde esa tasa.',
  },
  errorComun:
    'Pensar que el descuento es “gratis”. Pagar hoy reduce la plata disponible, y si la caja queda corta, puede tocar pedir un crédito más caro.',
  calculadora: '/compras',
};

export const NIVEL_2: Nivel = {
  numero: 2,
  ruta: 'empresa',
  id: 'proveedores',
  titulo: 'Proveedores e inventario',
  pregunta: '¿A quién le compro, cuánto y cuándo pago?',
  matematica: [
    'Descuento por pronto pago como tasa de interés.',
    'Rotación de inventario.',
    'Punto de reorden.',
    'Lote de compra.',
  ],
  ecuador: [
    'Factura electrónica: exige al proveedor una factura electrónica autorizada por el SRI y revisa que la clave de acceso sea válida.',
    'Retenciones: como comprador, tu negocio puede tener la obligación de retener impuestos a sus proveedores. Confirma con tu contador cuándo te aplica.',
  ],
  calculadoras: ['/compras'],
  lecciones: [porId('compras-reorden'), porId('rotacion-inventario'), prontoPagoTasa],
  parametros: [
    {
      id: 'sri-retencion-fuente-tarifas',
      nombre: 'Tarifas de retención en la fuente de IR',
      valor: null,
      unidad: '%',
      fuente: 'SRI (tablas de retención vigentes)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
    {
      id: 'sri-retencion-iva-tarifas',
      nombre: 'Tarifas de retención de IVA',
      valor: null,
      unidad: '%',
      fuente: 'SRI (tablas de retención vigentes)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
  ],
  reto: {
    id: 'reto-comparar-proveedores',
    titulo: 'Comparar dos proveedores reales',
    instrucciones: [
      'Pide cotización a dos proveedores del mismo producto, con la misma cantidad.',
      'Anota precio unitario, descuentos, plazo de pago, días de entrega y si entregan factura electrónica.',
      'Calcula la tasa implícita del descuento por pronto pago con la fórmula de la lección.',
      'Calcula el punto de reorden de ese producto con tus ventas diarias y tu stock de seguridad.',
      'Compara el costo total del pedido con cada proveedor y elige uno.',
    ],
    entregable:
      'Cuadro comparativo de dos proveedores con costo total del pedido, tasa del pronto pago, punto de reorden y la decisión escrita.',
    preguntaTutor:
      '¿Cómo calculaste el costo real de cada proveedor? Explícame qué números usaste y por qué uno gana frente al otro.',
    criterios: [
      'Compara los dos proveedores con el mismo producto y la misma cantidad.',
      'Calcula la tasa del pronto pago con días y descuento, no con intuición.',
      'Incluye el punto de reorden con ventas diarias, días de entrega y stock de seguridad.',
      'La decisión final menciona el costo total y el plazo de pago.',
    ],
  },
  estado: 'plantilla',
  pendientes: [
    'Cargar las tablas de retención en la fuente de IR e IVA vigentes desde el SRI, con fecha de la norma.',
    'Confirmar con SRI la obligación de agente de retención para pequeños negocios.',
    'Revisar la lección nueva pronto-pago-tasa (borrador).',
    'Definir el enlace oficial de factura electrónica y de consulta de clave de acceso.',
  ],
};
