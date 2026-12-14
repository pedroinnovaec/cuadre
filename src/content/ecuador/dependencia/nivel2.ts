import { ACTUARIAL_DEPENDENCIA } from '../actuarial';
import type { Nivel } from '../tipos';

export const DEP_2: Nivel = {
  numero: 2,
  ruta: 'dependencia',
  id: 'bajo-la-base-cargas-familiares',
  titulo: 'Bajo la base con cargas familiares',
  pregunta: '¿Qué gastos familiares y personales puedo declarar aunque no pague impuesto?',
  matematica: [
    'Porcentaje sobre un tope (18 %).',
    'Comparar dos valores y tomar el menor.',
    'Sumar gastos por categoría.',
  ],
  ecuador: [
    'Carga familiar: persona que depende de ti. Se pueden reportar hasta 5 cargas.',
    'Gastos personales: vivienda, educación, salud, alimentación, vestimenta y turismo.',
    'Canasta básica de enero 2026: USD 821,80 (citada por Crónica y Factuplan).',
    'Canastas: 7 sin cargas familiares y de 9 a 20 con cargas (citado por Primicias).',
    'La regla de rebaja de gastos personales se confirma en el SRI antes de usarla.',
  ],
  calculadoras: [],
  lecciones: [],
  parametros: [
    {
      id: 'dep-canasta-basica-2026',
      nombre: 'Canasta básica familiar de enero 2026',
      valor: 821.8,
      unidad: 'USD',
      fuente: 'INEC, citado por Crónica y Factuplan (confirmar en el INEC)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: true,
    },
    {
      id: 'dep-canastas-por-cargas',
      nombre: 'Número de canastas según cargas familiares',
      valor: '7 sin cargas; 9 a 20 con cargas',
      unidad: 'texto',
      fuente: 'Primicias',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: true,
    },
    {
      id: 'dep-detalle-canastas-por-cargas',
      nombre: 'Detalle del tope de canastas por número de cargas',
      valor: null,
      unidad: 'texto',
      fuente: 'SRI (por confirmar)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
  ],
  reto: {
    id: 'dep-reto-cargas-gastos',
    titulo: 'Ordena tus gastos personales con facturas a tu nombre',
    instrucciones: [
      'Anota cuántas cargas familiares tienes y quién depende de ti.',
      'Reúne facturas a tu nombre de los últimos meses, separadas por categoría: salud, educación, vivienda, alimentación y vestimenta.',
      'Suma los gastos de cada categoría y después el total del año.',
      'Calcula el 18 % de tus gastos totales y el 18 % del tope en canastas que te corresponde según tus cargas.',
      'Anota el menor de los dos valores: ese es el monto que podría rebajarse.',
    ],
    entregable:
      'Hoja de gastos por categoría con facturas a tu nombre, total anual y el menor entre los dos cálculos de rebaja.',
    preguntaTutor:
      'Pregunta para pensar: ¿por qué un gasto sin factura a tu nombre no sirve para la declaración? Explica qué pasaría con el total.',
    criterios: [
      'Cada gasto tiene factura o comprobante a tu nombre.',
      'Los gastos se separan por categoría antes de sumar.',
      'El cálculo de rebaja usa el menor de los dos valores, con la regla confirmada en el SRI.',
      'Explica cuántas cargas declaras y por qué.',
    ],
  },
  ejemploActuarial: ACTUARIAL_DEPENDENCIA[2],
  estado: 'plantilla',
  pendientes: [
    'Confirmar en el SRI la regla de rebaja por gastos personales (18 %) y el tope de canastas.',
    'Cargar el detalle del tope de canastas por número de cargas, con fuente oficial.',
    'Confirmar el máximo de cargas familiares reportables.',
    'Completar vigenteDesde de la canasta básica y de la tabla de canastas.',
  ],
};
