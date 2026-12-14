import { ACTUARIAL_DEPENDENCIA } from '../actuarial';
import type { Nivel } from '../tipos';

export const DEP_5: Nivel = {
  numero: 5,
  ruta: 'dependencia',
  id: 'tramos-10-12',
  titulo: 'Obligaciones y derechos: tramos 10 % y 12 %',
  pregunta: '¿Cuánto impuesto me toca cuando mi ingreso sube a los tramos medios?',
  matematica: [
    'Impuesto por tramo: cuota fija más porcentaje sobre el excedente.',
    'Porcentaje sobre el excedente.',
    'Ordenar respaldos y plazos.',
  ],
  ecuador: [
    'Tramo de USD 15.549,00 a 20.188,00: USD 167,00 más 10 % del excedente.',
    'Tramo de USD 20.188,00 a 26.700,00: USD 631,00 más 12 % del excedente.',
    'Tabla progresiva 2026 según NMS Law (resolución NAC-DGERCGC25-00000043): una sola fuente (por confirmar).',
    'Mantén respaldos y declaraciones. Los plazos de conservación se confirman en el SRI (por confirmar).',
  ],
  calculadoras: [],
  lecciones: [],
  parametros: [
    {
      id: 'dep-tabla-progresiva-tramos-medios',
      nombre: 'Tabla progresiva 2026 para tramos medios',
      valor: 'Tramo 15.549–20.188: 167 + 10 %; 20.188–26.700: 631 + 12 %',
      unidad: 'texto',
      fuente: 'SRI, resolución NAC-DGERCGC25-00000043 (citada por NMS Law)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
    {
      id: 'dep-plazo-conservacion-respaldos',
      nombre: 'Plazo de conservación de respaldos tributarios',
      valor: null,
      unidad: 'texto',
      fuente: 'SRI (por confirmar)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
  ],
  reto: {
    id: 'dep-reto-tramo-medio',
    titulo: 'Calcula tu impuesto en el tramo de 10 % y 12 %',
    instrucciones: [
      'Toma tu ingreso anual con cifras exactas. Ejemplo: USD 18.000,00.',
      'Confirma en qué tramo cae: entre USD 15.549,00 y 20.188,00 se usa el 10 %.',
      'Resta 15.549 del ingreso para obtener el excedente: 18.000 - 15.549 = 2.451.',
      'Calcula el 10 % del excedente y suma la cuota fija de USD 167,00: 245,10 + 167,00 = USD 412,10.',
      'Anota los respaldos que guardas y el plazo en que los conservas.',
    ],
    entregable:
      'Cálculo del impuesto con el tramo, excedente y cuota fija, más la lista de respaldos y plazos.',
    preguntaTutor:
      'Pregunta para pensar: ¿por qué sumamos la cuota fija de USD 167,00 al 10 % del excedente? Explica qué parte del ingreso paga cada cosa.',
    criterios: [
      'Ubica el ingreso en el tramo correcto.',
      'El excedente se calcula restando el límite inferior del tramo.',
      'Suma la cuota fija y la tasa sobre el excedente.',
      'Anota respaldos y plazos de conservación confirmados en el SRI.',
    ],
  },
  ejemploActuarial: ACTUARIAL_DEPENDENCIA[5],
  estado: 'plantilla',
  pendientes: [
    'Confirmar la tabla de tramos medios en el SRI y completar vigenteDesde.',
    'Confirmar los plazos de conservación de respaldos.',
    'Elegir una sola fuente oficial para la tabla 2026.',
  ],
};
