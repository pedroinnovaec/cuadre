import { ACTUARIAL_DEPENDENCIA } from '../actuarial';
import type { Nivel } from '../tipos';

export const DEP_7: Nivel = {
  numero: 7,
  ruta: 'dependencia',
  id: 'tramos-altos',
  titulo: 'Obligaciones y derechos: tramos altos',
  pregunta: '¿Cuándo me conviene pedir asesoría profesional?',
  matematica: [
    'Tabla progresiva con tramos de 25 %, 30 %, 35 % y 37 %.',
    'Impuesto base más porcentaje sobre el excedente.',
    'Comparar el costo de asesoría con el impuesto que se puede ahorrar.',
  ],
  ecuador: [
    'Tramos de 25 %, 30 %, 35 % y 37 % sobre el excedente, según la tabla 2026.',
    'Impuesto base de cada tramo: 4.965 (25 %), 8.823 (30 %), 15.025 (35 %) y 24.572 (37 %); por confirmar.',
    'Cuándo consultar a un contador: ingresos de varias fuentes, honorarios o inversiones.',
    'Misma tabla 2026: revisar cada año.',
  ],
  calculadoras: [],
  lecciones: [],
  parametros: [
    {
      id: 'dep-tramos-altos-tasas',
      nombre: 'Tasas de los tramos altos',
      valor: '25 %, 30 %, 35 % y 37 %',
      unidad: 'texto',
      fuente: 'SRI (tabla 2026, por confirmar)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
    {
      id: 'dep-tramos-altos-impuesto-base',
      nombre: 'Impuesto base de los tramos altos',
      valor: '4.965 · 8.823 · 15.025 · 24.572',
      unidad: 'texto',
      fuente: 'SRI (tabla 2026, por confirmar)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
  ],
  reto: {
    id: 'dep-reto-asesoria',
    titulo: 'Decide si necesitas un contador',
    instrucciones: [
      'Calcula tu ingreso anual total de todas las fuentes. Ejemplo: USD 50.000,00.',
      'Ubica tu tramo en la tabla del SRI. Con USD 50.000,00 estás por encima de USD 46.575,00.',
      'Aplica la fórmula de tu tramo: impuesto base + tasa × excedente, con la tabla vigente.',
      'Anota cuánto podrías ahorrar con gastos deducibles y cuánto cuesta un contador.',
      'Escribe tres preguntas para tu contador sobre tu caso.',
    ],
    entregable:
      'Ficha con ingreso anual, tramo, impuesto estimado, ahorro posible y preguntas para el contador.',
    preguntaTutor:
      'Pregunta para pensar: ¿cuándo el costo de un contador se paga solo con el impuesto que ayuda a ahorrar? Explica tu cálculo.',
    criterios: [
      'El ingreso anual incluye todas las fuentes.',
      'El tramo se ubica con la tabla vigente y no con cifras de memoria.',
      'La comparación entre costo de asesoría y ahorro está escrita con números.',
      'Incluye al menos tres preguntas para el contador.',
    ],
  },
  ejemploActuarial: ACTUARIAL_DEPENDENCIA[7],
  estado: 'plantilla',
  pendientes: [
    'Cargar la tabla de tramos altos 2026 completa del SRI, con fecha.',
    'Confirmar las bases de impuesto de cada tramo.',
    'Confirmar la regla de declaración por varias fuentes de ingreso.',
  ],
};
