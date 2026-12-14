import { ACTUARIAL_DEPENDENCIA } from '../actuarial';
import type { Nivel } from '../tipos';

export const DEP_4: Nivel = {
  numero: 4,
  ruta: 'dependencia',
  id: 'superas-la-base-proyeccion',
  titulo: 'Superas la base: proyección y declaración',
  pregunta: '¿Cuánto impuesto pagaré este año y cómo lo declaro?',
  matematica: [
    'Impuesto por tramos: solo el excedente paga la tasa.',
    'Proyección anual a partir de ingresos mensuales.',
    'Porcentaje sobre el excedente.',
  ],
  ecuador: [
    'Desde la base de USD 12.208,00 se paga impuesto a la renta por tramos.',
    'Tramo de USD 12.208,00 a 15.549,00: 5 % sobre el excedente.',
    'Formulario de retenciones que entrega tu empleador: revísalo antes de declarar.',
    'La declaración anual del ejercicio 2026 se presenta en el primer trimestre de 2027.',
    'Fecha límite: según el noveno dígito de tu RUC o cédula (por confirmar).',
    'Si superas la base, declaras. Con facturas a tu nombre puedes deducir gastos personales.',
  ],
  calculadoras: [],
  lecciones: [],
  parametros: [
    {
      id: 'dep-tramo-12208-15549',
      nombre: 'Tramo de 12.208 a 15.549: tasa sobre el excedente',
      valor: 5,
      unidad: '%',
      fuente: 'SRI (tabla anual de impuesto a la renta)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
    {
      id: 'dep-fecha-declaracion-noveno-digito',
      nombre: 'Fecha límite de declaración según noveno dígito',
      valor: null,
      unidad: 'texto',
      fuente: 'SRI (calendario de declaraciones)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
  ],
  reto: {
    id: 'dep-reto-proyeccion-impuesto',
    titulo: 'Proyecta tu impuesto del año con tu sueldo real',
    instrucciones: [
      'Toma tu sueldo mensual bruto y multiplícalo por 12. Ejemplo: USD 1.100,00 × 12 = USD 13.200,00.',
      'Resta la fracción básica de USD 12.208,00 para saber el excedente. Ejemplo: USD 13.200,00 - USD 12.208,00 = USD 992,00.',
      'Multiplica el excedente por la tasa del tramo para estimar el impuesto. Ejemplo: USD 992,00 × 5 % = USD 49,60.',
      'Anota tus gastos personales deducibles del año y calcula si bajan tu excedente.',
      'Ubica tu noveno dígito del RUC o cédula y anota la fecha límite de declaración en el SRI.',
    ],
    entregable:
      'Proyección anual de ingreso, excedente, impuesto estimado, gastos deducibles y fecha de declaración.',
    preguntaTutor:
      'Pregunta para pensar: ¿por qué solo el excedente sobre la base paga el 5 %, y no todo tu ingreso? Explica con tus números.',
    criterios: [
      'El excedente se calcula restando la base del ingreso anual.',
      'El impuesto estimado usa la tasa del tramo, no el total del ingreso.',
      'La fecha de declaración se anota según el noveno dígito.',
      'La proyección incluye gastos deducibles respaldados con factura.',
    ],
  },
  ejemploActuarial: ACTUARIAL_DEPENDENCIA[4],
  estado: 'plantilla',
  pendientes: [
    'Cargar la tabla progresiva 2026 completa del SRI, con fecha.',
    'Confirmar el calendario de declaración por noveno dígito del ejercicio.',
    'Completar vigenteDesde y revisarAntesDe del tramo del 5 %.',
  ],
};
