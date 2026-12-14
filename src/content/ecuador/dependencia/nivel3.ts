import { ACTUARIAL_DEPENDENCIA } from '../actuarial';
import type { Nivel } from '../tipos';

export const DEP_3: Nivel = {
  numero: 3,
  ruta: 'dependencia',
  id: 'bajo-la-base-aportes-beneficios',
  titulo: 'Bajo la base: aportes y beneficios',
  pregunta: '¿Qué me corresponde por ley además del sueldo y qué aparece en mi rol?',
  matematica: [
    'Porcentajes de aportes sobre el sueldo.',
    'Décimo tercero y cuarto: cálculo anual.',
    'Sumar beneficios a un sueldo para ver el total.',
  ],
  ecuador: [
    'Aporte personal y patronal al IESS sobre el sueldo: 9,45 % y 11,15 %.',
    'Décimo tercero: 1/12 de lo recibido en el año. Décimo cuarto: un salario básico unificado.',
    'Fondos de reserva: aprox. 8,33 % desde el 2.º año de trabajo (por confirmar).',
    'Vacaciones y utilidades: revisa cómo se calculan en el Código del Trabajo y en tu empresa.',
    'Salario básico unificado: USD 482,00 en 2026 y USD 500,00 en 2027 (Decreto Ejecutivo 538, anunciado el 23 de noviembre de 2026).',
  ],
  calculadoras: [],
  lecciones: [],
  parametros: [
    {
      id: 'dep-sbu-2026',
      nombre: 'Salario básico unificado 2026',
      valor: 482,
      unidad: 'USD',
      fuente: 'Decreto Ejecutivo 538 (citado por Primicias)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: true,
    },
    {
      id: 'dep-sbu-2027',
      nombre: 'Salario básico unificado 2027',
      valor: 500,
      unidad: 'USD',
      fuente: 'Decreto Ejecutivo 538, anunciado el 23 de noviembre de 2026 (citado por Primicias)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: true,
    },
    {
      id: 'dep-decimos-reglas',
      nombre: 'Cálculo de décimos tercero y cuarto',
      valor: 'Décimo cuarto = 1 SBU; décimo tercero = 1/12 de lo recibido en el año',
      unidad: 'texto',
      fuente: 'Primicias',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: true,
    },
    {
      id: 'dep-fondos-reserva',
      nombre: 'Fondos de reserva desde el segundo año',
      valor: 8.33,
      unidad: '%',
      fuente: 'IESS (por confirmar)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
  ],
  reto: {
    id: 'dep-reto-beneficios-rol',
    titulo: 'Revisa tu rol y tus beneficios',
    instrucciones: [
      'Toma tu rol de pagos del mes y marca cada ingreso y descuento.',
      'Confirma que el aporte personal al IESS sea 9,45 % de tu sueldo. Ejemplo: USD 510,00 × 9,45 % = USD 48,20.',
      'Calcula un décimo tercero de tu último año: total recibido ÷ 12.',
      'Si ya llevas más de un año en el trabajo, calcula el fondo de reserva mensual con el porcentaje por confirmar.',
      'Escribe una lista de tres derechos que quieras confirmar con tu empleador o con el Ministerio del Trabajo.',
    ],
    entregable:
      'Cuadro de beneficios con décimos, aporte al IESS, fondo de reserva estimado y lista de derechos por confirmar.',
    preguntaTutor:
      'Pregunta para pensar: ¿qué diferencia hay entre el aporte personal y el aporte patronal al IESS? Explica quién paga cada uno y por qué.',
    criterios: [
      'Identifica cada ingreso y descuento del rol con el nombre que aparece en el rol.',
      'El aporte personal se calcula con el porcentaje del IESS.',
      'El décimo tercero se calcula como total anual ÷ 12.',
      'La lista de derechos incluye al menos uno confirmado en fuente oficial.',
    ],
  },
  ejemploActuarial: ACTUARIAL_DEPENDENCIA[3],
  estado: 'plantilla',
  pendientes: [
    'Verificar el porcentaje de fondos de reserva y su fuente en el IESS.',
    'Confirmar en el Ministerio del Trabajo las reglas de vacaciones y utilidades.',
    'Confirmar la publicación oficial del Decreto Ejecutivo 538 y completar vigenteDesde.',
  ],
};
