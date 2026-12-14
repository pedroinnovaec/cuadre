import { LECCIONES } from '../lecciones';
import type { Leccion } from '../tipos';
import type { Nivel } from './tipos';

const porId = (id: string): Leccion => {
  const leccion = LECCIONES.find((l) => l.id === id);
  if (!leccion) throw new Error(`Lección no encontrada: ${id}`);
  return leccion;
};

// BORRADOR: lección nueva, revisar antes de publicar.
const costoUnitario: Leccion = {
  id: 'costo-unitario',
  titulo: 'Costo unitario: cuánto cuesta hacer una unidad',
  minutos: 3,
  analogia:
    'Una tanda de 400 panes cuesta USD 600,00 en arriendo, luz y horno. Cada pan carga una parte de esos USD 600,00.',
  pasos: [
    'Costos fijos: lo que pagas aunque no produzcas, como arriendo, luz, internet o un sueldo fijo.',
    'Costos variables por unidad: lo que gastas en cada producto, como materia prima, empaque o transporte.',
    'Costo fijo por unidad = costos fijos del mes ÷ unidades que produces en el mes.',
    'Costo unitario = costo fijo por unidad + costo variable por unidad.',
    'Si el precio incluye IVA del 15 %, divídelo entre 1,15. Ejemplo: USD 11,50 ÷ 1,15 = USD 10,00.',
  ],
  miniCaso: {
    situacion:
      'Una panadería en Cuenca produce 400 panes al mes. Sus costos fijos son USD 600,00 y cada pan lleva USD 0,25 de harina, levadura y funda.',
    pregunta: '¿Cuál es el costo unitario de un pan?',
    respuesta:
      'Costo fijo por pan: USD 600 ÷ 400 = USD 1,50. Costo unitario: USD 1,50 + USD 0,25 = USD 1,75.',
  },
  errorComun:
    'Calcular el costo solo con la harina y olvidar los costos fijos. El precio parece rentable, pero no alcanza para el arriendo y la luz.',
  calculadora: '/precio',
};

export const NIVEL_1: Nivel = {
  numero: 1,
  ruta: 'empresa',
  id: 'idea',
  titulo: 'La idea',
  pregunta: '¿Cuánto me cuesta hacer una unidad y a cuánto la vendo?',
  matematica: [
    'Costos fijos y variables.',
    'Costo unitario.',
    'Margen bruto y markup (margen sobre costo).',
    'Porcentajes.',
  ],
  ecuador: [
    'IVA general de 15 %: puede ir dentro o fuera del precio. Cuando el precio incluye IVA, se separa dividiendo entre 1,15.',
    'RUC: número que identifica a tu negocio ante el SRI. Confirma con el SRI qué obligaciones te corresponden.',
  ],
  calculadoras: ['/precio'],
  lecciones: [porId('margen-bruto'), costoUnitario],
  parametros: [
    {
      id: 'iva-tarifa-general',
      nombre: 'Tarifa general de IVA',
      valor: 15,
      unidad: '%',
      fuente: 'SRI (Servicio de Rentas Internas)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
  ],
  reto: {
    id: 'reto-precio-producto',
    titulo: 'Fijar el precio de tu producto',
    instrucciones: [
      'Escribe el nombre del producto y la unidad en que lo vendes (una unidad, una funda, una porción).',
      'Anota los costos variables por unidad: materia prima, empaque y transporte de cada una.',
      'Anota los costos fijos del mes y cuántas unidades esperas producir. Calcula el costo unitario.',
      'Elige un margen bruto objetivo y calcula el precio sin IVA.',
      'Si el precio se publica con IVA del 15 %, súmalo y anota el precio final.',
      'Compara tu precio con dos competidores y escribe si tu margen es suficiente.',
    ],
    entregable:
      'Hoja de precio con costo unitario, precio sin IVA, precio con IVA, margen bruto y markup, y una frase que justifique el margen elegido.',
    preguntaTutor:
      '¿Cómo llegaste al precio que escribiste? Explícame paso a paso qué costos sumaste y por qué elegiste ese margen.',
    criterios: [
      'El costo unitario incluye los costos variables y una parte de los costos fijos.',
      'El precio sin IVA se calcula dividiendo el precio con IVA entre 1,15 cuando corresponda.',
      'Muestra margen bruto y margen sobre costo, y los distingue.',
      'Incluye una razón escrita para el margen elegido.',
    ],
  },
  estado: 'plantilla',
  pendientes: [
    'Verificar en el SRI la tarifa de IVA vigente (15%) y su texto de referencia.',
    'Cargar ejemplos con productos y servicios que tengan tratamiento de IVA distinto, solo tras confirmarlo en el SRI.',
    'Revisar la lección nueva costo-unitario (borrador).',
    'Definir la explicación de RUC con su enlace oficial y la fecha de la norma.',
  ],
};
