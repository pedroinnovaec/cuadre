import { ACTUARIAL_DEPENDENCIA } from '../actuarial';
import type { Nivel } from '../tipos';

export const DEP_0: Nivel = {
  numero: 0,
  ruta: 'dependencia',
  id: 'que-es-cada-cosa',
  titulo: 'Qué es cada cosa',
  pregunta: '¿Qué significan los términos de mi sueldo y de mis compras?',
  matematica: [
    'Porcentajes: cómo se calcula el IVA y el aporte al IESS.',
    'Base imponible: sobre qué monto se aplica una tasa.',
    'Sueldo líquido: lo que queda después de los descuentos.',
  ],
  ecuador: [
    'IVA: lo pagas al comprar. No es parte de tu ingreso, aunque aparezca en la factura.',
    'Retención en la fuente: tu empleador entrega al SRI una parte de tu sueldo a cuenta del impuesto anual.',
    'Aporte personal al IESS: 9,45 % del sueldo. Aporte patronal: 11,15 % que paga el empleador.',
    'Comprobante de venta a tu nombre: sin factura a tu nombre no puedes deducir gastos personales.',
  ],
  calculadoras: [],
  lecciones: [],
  parametros: [
    {
      id: 'dep-iva-tarifa-general',
      nombre: 'Tarifa de IVA vigente',
      valor: 15,
      unidad: '%',
      fuente: 'SRI (Servicio de Rentas Internas)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
    {
      id: 'dep-iess-aporte-personal',
      nombre: 'Aporte personal al IESS en relación de dependencia',
      valor: 9.45,
      unidad: '%',
      fuente: 'IESS (cifra citada por Primicias y El Universo)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: true,
    },
    {
      id: 'dep-iess-aporte-patronal',
      nombre: 'Aporte del empleador al IESS',
      valor: 11.15,
      unidad: '%',
      fuente: 'IESS (cifra citada por El Universo)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: true,
    },
  ],
  reto: {
    id: 'dep-reto-vocabulario',
    titulo: 'Lee tu rol de pagos con tus números',
    instrucciones: [
      'Consigue tu último rol de pagos o un recibo de sueldo del mes.',
      'Anota tu sueldo bruto, el aporte personal al IESS y la retención en la fuente, si aparece.',
      'Calcula tu sueldo líquido: sueldo bruto menos aporte personal menos retención.',
      'Haz una lista de tres compras del mes y calcula cuánto IVA pagaste en cada una.',
      'Revisa si tienes comprobantes a tu nombre de tus gastos personales.',
    ],
    entregable:
      'Ficha con sueldo bruto, aporte personal, retención, sueldo líquido y el IVA de tres compras, con la explicación de cada término.',
    preguntaTutor:
      'Pregunta para pensar: ¿por qué el dinero que recibes es menor que el sueldo bruto? Explica qué descuentos encontraste y de dónde salen.',
    criterios: [
      'Identifica el sueldo bruto y el sueldo líquido, y explica la diferencia.',
      'Calcula el aporte personal al IESS con el porcentaje indicado en el parámetro.',
      'Explica con palabras qué es el IVA y por qué no es tu ingreso.',
      'Sabe qué comprobante necesita para deducir un gasto personal.',
    ],
  },
  ejemploActuarial: ACTUARIAL_DEPENDENCIA[0],
  estado: 'plantilla',
  pendientes: [
    'Verificar la tarifa de IVA vigente en el SRI y completar vigenteDesde.',
    'Confirmar aporte personal y patronal en el IESS y completar vigenteDesde (verificados sin fecha de vigencia).',
    'Cargar la tabla de retención en la fuente de referencia con la tabla vigente del SRI.',
  ],
};
