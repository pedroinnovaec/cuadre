import type { Leccion } from '../tipos';
import type { Nivel } from './tipos';

// BORRADOR: lección nueva, revisar antes de publicar.
const tasaNominalEfectiva: Leccion = {
  id: 'tasa-nominal-efectiva',
  titulo: 'Tasa nominal y tasa efectiva: qué pagas de verdad',
  minutos: 3,
  analogia:
    'Dos tiendas anuncian el mismo precio, pero una cobra la funda aparte. Con los créditos pasa igual: importa lo que pagas de verdad.',
  pasos: [
    'Tasa nominal: la tasa que se anuncia, sin contar cuántas veces al año se cobran los intereses.',
    'Tasa efectiva: lo que realmente pagas en un año, cuando los intereses se suman al saldo.',
    'Si la tasa nominal anual se cobra cada mes, la tasa mensual es la nominal ÷ 12.',
    'Tasa efectiva anual = (1 + tasa mensual)^12 - 1.',
    'Compara siempre tasas efectivas y pide la tabla de pagos antes de firmar.',
  ],
  miniCaso: {
    situacion:
      'Una cooperativa ofrece un crédito de USD 1.000,00 a 12 meses con 12 % nominal anual, cobrado cada mes.',
    pregunta: '¿Cuál es la tasa efectiva anual?',
    respuesta:
      'Tasa mensual: 12 % ÷ 12 = 1 %. Tasa efectiva: (1,01)^12 - 1 = 12,68 %. Aunque el anuncio dice 12 %, el costo real del dinero es 12,68 % anual.',
  },
  errorComun:
    'Comparar la tasa nominal de un banco con la efectiva de otro. Así parece que uno cobra menos cuando en realidad cobra más.',
};

export const NIVEL_5: Nivel = {
  numero: 5,
  ruta: 'empresa',
  id: 'financiamiento',
  titulo: 'Financiarme',
  pregunta: '¿Me conviene este crédito?',
  matematica: [
    'Interés simple y compuesto.',
    'Tasa nominal frente a tasa efectiva.',
    'Tabla de amortización.',
    'Valor del dinero en el tiempo.',
  ],
  ecuador: [
    'Crédito de cooperativa, banco y BanEcuador: cada uno publica su tasa efectiva. Lee esa tasa antes de comparar.',
    'Tasas referenciales y máximas efectivas publicadas por el Banco Central del Ecuador: sirven como punto de comparación.',
  ],
  calculadoras: ['/credito'],
  lecciones: [tasaNominalEfectiva],
  parametros: [
    {
      id: 'bce-tasa-referencial',
      nombre: 'Tasa de interés referencial por segmento de crédito',
      valor: null,
      unidad: '%',
      fuente: 'Banco Central del Ecuador',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
    {
      id: 'bce-tasa-maxima-efectiva',
      nombre: 'Tasa máxima efectiva por segmento de crédito',
      valor: null,
      unidad: '%',
      fuente: 'Banco Central del Ecuador / Superintendencia de Bancos',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
  ],
  reto: {
    id: 'reto-comparar-creditos',
    titulo: 'Comparar dos ofertas de crédito y defender la elegida',
    instrucciones: [
      'Pide dos ofertas por escrito, por ejemplo de una cooperativa, un banco o BanEcuador: monto, plazo, tasa nominal, tasa efectiva y comisiones.',
      'Calcula la tasa efectiva anual de cada oferta si solo tienes la nominal.',
      'Arma la tabla de amortización de los primeros 12 meses para las dos ofertas.',
      'Suma el costo total de cada crédito: intereses más comisiones.',
      'Elige una oferta y escribe por qué la eliges frente a la otra.',
    ],
    entregable:
      'Cuadro comparativo de dos ofertas con tasa efectiva, tabla de amortización de 12 meses, costo total y la decisión defendida por escrito.',
    preguntaTutor:
      '¿Cómo calculaste el costo total de cada crédito? Explícame qué tasa usaste y por qué la elegiste.',
    criterios: [
      'Compara las dos ofertas con tasa efectiva, no solo con la nominal.',
      'La tabla de amortización muestra cuota, interés y saldo por mes.',
      'El costo total incluye intereses y comisiones.',
      'La decisión está justificada con al menos un número de la comparación.',
    ],
  },
  estado: 'plantilla',
  pendientes: [
    'Cargar las tasas referenciales y máximas efectivas vigentes del Banco Central del Ecuador, con fecha de publicación.',
    'Cargar las tasas de Pichincha y confirmar el producto de JEP en el simulador de crédito (/credito).',
    'Revisar la lección nueva tasa-nominal-efectiva (borrador).',
    'Confirmar con BanEcuador y una cooperativa cómo publican su tasa efectiva, para el ejemplo del reto.',
  ],
};
