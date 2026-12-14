import { ACTUARIAL_DEPENDENCIA } from '../actuarial';
import type { Nivel } from '../tipos';

export const DEP_6: Nivel = {
  numero: 6,
  ruta: 'dependencia',
  id: 'tramos-15-20',
  titulo: 'Obligaciones y derechos: tramos 15 % y 20 %',
  pregunta: '¿Qué cambia cuando mi ingreso llega a los tramos altos de 15 % y 20 %?',
  matematica: [
    'Cuota fija más porcentaje sobre el excedente.',
    'Comparar ingresos adicionales con el sueldo.',
    'Proyectar la obligación anual.',
  ],
  ecuador: [
    'Tramo de USD 26.700,00 a 35.136,00: USD 1.412,00 más 15 % del excedente.',
    'Tramo de USD 35.136,00 a 46.575,00: USD 2.678,00 más 20 % del excedente.',
    'Otros ingresos además del sueldo pueden cambiar tu tramo. Revisa tu obligación cada año.',
  ],
  calculadoras: [],
  lecciones: [],
  parametros: [
    {
      id: 'dep-tabla-tramos-altos',
      nombre: 'Tabla 2026 para tramos de 15 % y 20 %',
      valor: 'Tramo 26.700–35.136: 1.412 + 15 %; 35.136–46.575: 2.678 + 20 %',
      unidad: 'texto',
      fuente: 'SRI (tabla 2026; misma fuente que el nivel 5)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
  ],
  reto: {
    id: 'dep-reto-tramo-alto',
    titulo: 'Calcula el impuesto con ingresos adicionales',
    instrucciones: [
      'Anota tu sueldo anual y cualquier ingreso adicional: honorarios, arriendos o ventas.',
      'Suma los dos para obtener el ingreso anual total. Ejemplo: USD 24.000,00 de sueldo + USD 6.000,00 = USD 30.000,00.',
      'Ubica el tramo: USD 30.000,00 cae entre 26.700 y 35.136, con USD 1.412,00 + 15 %.',
      'Calcula el excedente y el impuesto: (30.000 - 26.700) × 15 % = 495; 495 + 1.412 = USD 1.907,00.',
      'Compara con el ingreso del año anterior y anota si cambiaste de tramo.',
    ],
    entregable:
      'Cuadro con ingresos sumados, tramo, excedente, impuesto estimado y comparación con el año anterior.',
    preguntaTutor:
      'Pregunta para pensar: ¿por qué el tramo depende del ingreso total del año y no solo del sueldo? Explica con tu ejemplo.',
    criterios: [
      'Los ingresos adicionales se suman antes de ubicar el tramo.',
      'El impuesto estimado usa la cuota fija del tramo y el porcentaje sobre el excedente.',
      'Compara el año con el anterior para ver si cambió el tramo.',
      'Explica con palabras por qué cambia el impuesto.',
    ],
  },
  ejemploActuarial: ACTUARIAL_DEPENDENCIA[6],
  estado: 'plantilla',
  pendientes: [
    'Confirmar la tabla de tramos altos 2026 y completar vigenteDesde.',
    'Revisar en el SRI la regla de cambio de tramo con ingresos adicionales.',
    'Decidir si este nivel incluye un ejemplo con honorarios.',
  ],
};
