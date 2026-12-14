import { LECCIONES } from '../lecciones';
import type { Leccion } from '../tipos';
import type { Nivel } from './tipos';

const porId = (id: string): Leccion => {
  const leccion = LECCIONES.find((l) => l.id === id);
  if (!leccion) throw new Error(`Lección no encontrada: ${id}`);
  return leccion;
};

// BORRADOR: lección nueva, revisar antes de publicar.
const margenContribucion: Leccion = {
  id: 'margen-contribucion',
  titulo: 'Margen de contribución y margen de seguridad',
  minutos: 3,
  analogia:
    'Cada venta aporta una parte para pagar el arriendo y la luz. Lo que queda después de su costo ayuda a cubrir los gastos fijos.',
  pasos: [
    'Margen de contribución por unidad = precio de venta - costo variable por unidad.',
    'Margen de contribución en porcentaje = margen por unidad ÷ precio de venta.',
    'Punto de equilibrio en unidades = costos fijos del mes ÷ margen de contribución por unidad.',
    'Margen de seguridad = (ventas proyectadas - ventas de equilibrio) ÷ ventas proyectadas.',
    'Si el margen de seguridad es bajo, sube el precio, baja el costo variable o reduce gastos fijos.',
  ],
  miniCaso: {
    situacion:
      'Una tienda vende un producto a USD 5,00 que cuesta USD 2,00 en mercadería y empaque. Sus costos fijos son USD 1.200,00 al mes y espera vender 500 unidades.',
    pregunta:
      '¿Cuál es el margen de contribución en dólares y en porcentaje, y cuál es el margen de seguridad?',
    respuesta:
      'Margen por unidad: USD 5 - USD 2 = USD 3, que es el 60 % del precio. Equilibrio: USD 1.200 ÷ USD 3 = 400 unidades. Margen de seguridad: (500 - 400) ÷ 500 = 20 %. Las ventas pueden bajar 20 % antes de que el negocio pierda.',
  },
  errorComun:
    'Mirar solo el precio de venta y olvidar el costo variable. Un producto con poco margen no ayuda a pagar los gastos fijos.',
  calculadora: '/equilibrio',
};

export const NIVEL_3: Nivel = {
  numero: 3,
  ruta: 'empresa',
  id: 'equilibrio',
  titulo: '¿Cuánto debo vender?',
  pregunta: '¿Cuántas unidades necesito para no perder?',
  matematica: [
    'Margen de contribución.',
    'Punto de equilibrio en unidades y en dólares.',
    'Margen de seguridad.',
  ],
  ecuador: [
    'Sueldo básico unificado: lo fija el Ministerio del Trabajo. Si pagas sueldos, es un costo fijo del negocio.',
    'Aportes al IESS: se calculan sobre el sueldo con porcentajes patronal y personal. Usa las tasas vigentes publicadas por el IESS.',
  ],
  calculadoras: ['/equilibrio'],
  lecciones: [porId('punto-equilibrio'), margenContribucion],
  parametros: [
    {
      id: 'iess-aporte-patronal',
      nombre: 'Aporte patronal al IESS',
      valor: null,
      unidad: '%',
      fuente: 'IESS (Instituto Ecuatoriano de Seguridad Social)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
    {
      id: 'iess-aporte-personal',
      nombre: 'Aporte personal al IESS',
      valor: null,
      unidad: '%',
      fuente: 'IESS (Instituto Ecuatoriano de Seguridad Social)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
    {
      id: 'sueldo-basico-unificado',
      nombre: 'Sueldo básico unificado',
      valor: null,
      unidad: 'USD',
      fuente: 'Ministerio del Trabajo',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
  ],
  reto: {
    id: 'reto-equilibrio-meta',
    titulo: 'Calcular tu punto de equilibrio y tu meta mensual',
    instrucciones: [
      'Lista todos tus costos fijos del mes, incluidos arriendo, servicios, internet y sueldos con sus aportes.',
      'Anota el precio de venta y el costo variable de un producto típico.',
      'Calcula el margen de contribución y el punto de equilibrio en unidades.',
      'Multiplica las unidades de equilibrio por el precio para obtener el punto de equilibrio en dólares.',
      'Define tu meta mensual de utilidad y calcula cuántas unidades necesitas para lograrla.',
      'Calcula tu margen de seguridad con las ventas que realmente esperas.',
    ],
    entregable:
      'Hoja con costos fijos, margen de contribución, punto de equilibrio en unidades y dólares, meta mensual y margen de seguridad.',
    preguntaTutor:
      '¿Cómo llegaste a tu punto de equilibrio? Explícame qué costos incluiste como fijos y por qué los consideraste así.',
    criterios: [
      'Los costos fijos incluyen arriendo, servicios y sueldos con aportes.',
      'El margen de contribución se calcula con costo variable, no con costo total.',
      'El punto de equilibrio está en unidades y en dólares.',
      'La meta mensual tiene un número de unidades y un margen de seguridad calculado.',
    ],
  },
  estado: 'plantilla',
  pendientes: [
    'Cargar el sueldo básico unificado vigente con fecha de publicación del Ministerio del Trabajo.',
    'Cargar las tasas de aporte patronal y personal vigentes desde el IESS, con fecha.',
    'Revisar la lección nueva margen-contribucion (borrador).',
    'Definir si el campo calculadoraNueva se usa en este nivel o queda sin valor.',
  ],
};
