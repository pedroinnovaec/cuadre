import { LECCIONES } from '../lecciones';
import type { Leccion } from '../tipos';
import type { Nivel } from './tipos';

const porId = (id: string): Leccion => {
  const leccion = LECCIONES.find((l) => l.id === id);
  if (!leccion) throw new Error(`Lección no encontrada: ${id}`);
  return leccion;
};

// BORRADOR: lección nueva, revisar antes de publicar.
const compararRegimenes: Leccion = {
  id: 'comparar-regimenes',
  titulo: 'Elegir régimen: primero el tope, después la tasa',
  minutos: 3,
  analogia:
    'Es como elegir un plan de celular: no basta el precio más bajo, también importa el límite de uso. Un régimen también tiene topes.',
  pasos: [
    'Antes de comparar, anota tus ventas anuales proyectadas, tu actividad y tus gastos.',
    'Revisa el tope de ingresos de cada régimen en el SRI. Si tus ventas lo superan, ese régimen no sirve.',
    'Calcula la obligación de cada opción con la tasa vigente publicada por el SRI, no de memoria.',
    'Suma los costos mensuales de cada escenario: impuestos, aportes al IESS, contador y facturación.',
    'Elige el régimen que cumple el tope y deja el mejor resultado. Guarda la fecha de la norma usada.',
  ],
  miniCaso: {
    situacion:
      'Una cocina de barrio en Ambato vende en promedio USD 1.500,00 al mes. Quiere saber si puede seguir en RIMPE Negocio Popular, con tope anual de USD 20.000,00.',
    pregunta: '¿Entra en el tope y cuánto espacio le queda?',
    respuesta:
      'Ventas anuales: USD 1.500 × 12 = USD 18.000. Está dentro del tope de USD 20.000 por USD 2.000. Si sus ventas pasan de unos USD 1.667 al mes, superará el tope y tendrá que revisar otro régimen.',
  },
  errorComun:
    'Elegir por la tasa más baja y olvidar el tope de ingresos. Pasarlo a mitad de año desordena las cuentas.',
};

export const NIVEL_4: Nivel = {
  numero: 4,
  ruta: 'empresa',
  id: 'formalizacion',
  titulo: 'Formalizarme',
  pregunta: '¿Qué régimen me conviene y cuánto pago?',
  matematica: [
    'Comparación de escenarios.',
    'Flujo de caja mensual.',
    'Provisiones para impuestos y aportes.',
  ],
  ecuador: [
    'RUC: obligatorio para operar como negocio ante el SRI.',
    'RIMPE Negocio Popular: tope anual de USD 20.000,00. RIMPE Emprendedor: tope anual de USD 300.000,00 (Lexis Noticias, 6 de julio de 2026).',
    'Recategorización automática del SRI en 2026: revisa tu categoría en el SRI.',
    'IESS: aportes según la situación del negocio y de cada trabajador.',
    'Calendario de obligaciones del SRI por noveno dígito del RUC.',
  ],
  calculadoras: ['/flujo', '/tributario'],
  lecciones: [porId('flujo-caja'), porId('separar-finanzas'), compararRegimenes],
  parametros: [
    {
      id: 'rimpe-np-tope-anual',
      nombre: 'Tope anual RIMPE Negocio Popular',
      valor: 20000,
      unidad: 'USD',
      fuente: 'SRI (citado por Lexis Noticias, 6 de julio de 2026)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: true,
    },
    {
      id: 'rimpe-emprendedor-tope-anual',
      nombre: 'Tope anual RIMPE Emprendedor',
      valor: 300000,
      unidad: 'USD',
      fuente: 'SRI (citado por Lexis Noticias, 6 de julio de 2026)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: true,
    },
    {
      id: 'sri-calendario-noveno-digito',
      nombre: 'Calendario de declaraciones por noveno dígito del RUC',
      valor: null,
      unidad: 'texto',
      fuente: 'SRI (calendario tributario publicado)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
    {
      id: 'sri-tarifas-impuesto-renta',
      nombre: 'Tarifas de impuesto a la renta',
      valor: null,
      unidad: 'texto',
      fuente: 'SRI (tabla de tarifas vigente)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
  ],
  reto: {
    id: 'reto-regimen-calendario',
    titulo: 'Elegir régimen y armar tu calendario de obligaciones',
    instrucciones: [
      'Anota tus ventas anuales proyectadas y tu actividad económica.',
      'Revisa en el SRI el tope de cada régimen que te aplica y marca cuáles cumples.',
      'Para cada régimen posible, calcula el costo mensual: impuestos, aportes y contador.',
      'Haz el flujo de caja mensual con el régimen elegido, incluyendo una provisión para impuestos.',
      'Ubica tu noveno dígito del RUC y arma tu calendario de declaraciones y pagos del año.',
    ],
    entregable:
      'Cuadro comparativo de regímenes con la elección justificada, flujo de caja mensual y calendario anual de obligaciones.',
    preguntaTutor:
      '¿Por qué elegiste ese régimen y no el otro? Explícame el cálculo que hiciste y qué tope revisaste.',
    criterios: [
      'Revisa el tope de ingresos antes de comparar costos.',
      'El cálculo de cada régimen usa la tasa vigente con fecha de publicación.',
      'El flujo de caja incluye una provisión para impuestos y aportes.',
      'El calendario se arma según el noveno dígito del RUC.',
    ],
  },
  estado: 'plantilla',
  pendientes: [
    'Confirmar en el SRI los topes de RIMPE Negocio Popular y RIMPE Emprendedor, con fecha de la norma (marcados como verificados sin fecha de vigencia).',
    'Cargar el calendario de declaraciones por noveno dígito vigente, con fecha.',
    'Cargar la tabla de tarifas de impuesto a la renta vigente, con fecha.',
    'Revisar la lección nueva comparar-regimenes (borrador).',
    'Definir las rutas /flujo y /tributario como calculadoras de este nivel.',
  ],
};
