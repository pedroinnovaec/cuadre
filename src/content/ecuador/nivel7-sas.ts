import { LECCIONES } from '../lecciones';
import type { Leccion } from '../tipos';
import type { Nivel } from './tipos';

const porId = (id: string): Leccion => {
  const leccion = LECCIONES.find((l) => l.id === id);
  if (!leccion) throw new Error(`Lección no encontrada: ${id}`);
  return leccion;
};

// BORRADOR: lección nueva, revisar antes de publicar.
const estadosFinancierosBasicos: Leccion = {
  id: 'estados-financieros-basicos',
  titulo: 'Estado de resultados y balance: la foto y la película del negocio',
  minutos: 3,
  analogia:
    'El estado de resultados es la libreta del mes: lo que entró y lo que salió. El balance es una foto del negocio.',
  pasos: [
    'Ventas - costo de ventas = utilidad bruta. Restando gastos, obtienes la utilidad antes de impuestos.',
    'Balance general: activos = pasivos + patrimonio. Lo que tiene el negocio se financia con deudas o con socios.',
    'Si el balance no cuadra, revisa primero caja y bancos. Casi siempre hay un movimiento sin registrar.',
    'Proyecta tres años con supuestos escritos: crecimiento de ventas, costo de mercadería y gastos.',
    'Un banco o un inversionista mira primero si el negocio genera caja, no solo utilidad. Presenta ambos.',
  ],
  miniCaso: {
    situacion:
      'Una tienda en Guayaquil vendió USD 10.000,00 en el año. El costo de la mercadería fue USD 6.000,00 y los gastos USD 2.500,00. Tiene activos por USD 5.000,00, deudas por USD 2.000,00 y patrimonio de los socios por USD 3.000,00.',
    pregunta: '¿Cuál es la utilidad antes de impuestos y cuadra el balance?',
    respuesta:
      'Utilidad bruta: USD 10.000 - USD 6.000 = USD 4.000. Antes de impuestos: USD 4.000 - USD 2.500 = USD 1.500. Balance: USD 2.000 + USD 3.000 = USD 5.000, igual a los activos. Sí cuadra.',
  },
  errorComun:
    'Tomar la utilidad como si fuera plata disponible. Parte de ella puede estar en inventario o en cuentas por cobrar, no en caja.',
};

export const NIVEL_7: Nivel = {
  numero: 7,
  ruta: 'empresa',
  id: 'sas',
  titulo: 'Mi compañía SAS',
  pregunta: '¿Ya justifica mi negocio ser una compañía?',
  matematica: [
    'Estados financieros básicos.',
    'Proyección a 3 años.',
    'Reparto de utilidades entre socios.',
  ],
  ecuador: [
    'Constitución en línea en la Superintendencia de Compañías. Capital mínimo: por confirmar.',
    'Obligaciones anuales ante la Superintendencia de Compañías, incluida la presentación de información financiera.',
    'Reparto de utilidades: se decide según el estatuto y la ley; conviene consultar con un abogado o contador.',
  ],
  calculadoras: [],
  calculadoraNueva: 'proyección y estados financieros',
  lecciones: [porId('capital-trabajo'), estadosFinancierosBasicos],
  parametros: [
    {
      id: 'supercias-constitucion-linea',
      nombre: 'Constitución de compañías en línea',
      valor: null,
      unidad: 'texto',
      fuente: 'Superintendencia de Compañías',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
    {
      id: 'supercias-capital-minimo',
      nombre: 'Capital mínimo para constituir una SAS',
      valor: null,
      unidad: 'USD',
      fuente: 'Superintendencia de Compañías',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
    {
      id: 'supercias-obligaciones-anuales',
      nombre: 'Obligaciones anuales y fechas de presentación',
      valor: null,
      unidad: 'texto',
      fuente: 'Superintendencia de Compañías',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
  ],
  reto: {
    id: 'reto-plan-financiero-sas',
    titulo: 'Plan financiero completo para una SAS',
    instrucciones: [
      'Arma el estado de resultados de los últimos 12 meses o del primer año proyectado.',
      'Arma el balance inicial con activos, pasivos y patrimonio, y verifica que cuadre.',
      'Proyecta tres años de ventas, costos y gastos con supuestos escritos.',
      'Calcula el flujo de caja de cada año y revisa si alcanza para pagar deudas.',
      'Define cómo se reparten las utilidades entre socios y anota el criterio.',
      'Revisa el plan con tu contador y anota sus observaciones.',
    ],
    entregable:
      'Plan financiero de tres años descargable (resultados, balance, flujo de caja y supuestos), con el reparto entre socios y el certificado final al aprobar los criterios.',
    preguntaTutor:
      '¿Cómo llegaste al crecimiento de ventas que proyectas? Explícame qué supuesto usaste y por qué lo consideras razonable.',
    criterios: [
      'El balance inicial cuadra: activos igual a pasivos más patrimonio.',
      'La proyección de tres años tiene supuestos escritos para ventas, costos y gastos.',
      'El flujo de caja de cada año está calculado y muestra si alcanza para pagar deudas.',
      'El reparto entre socios tiene un criterio escrito.',
    ],
  },
  estado: 'plantilla',
  pendientes: [
    'Confirmar en la Superintendencia de Compañías el proceso vigente de constitución en línea, con fecha.',
    'Confirmar que no existe capital mínimo para la SAS según la norma vigente, y cargar el valor como dato verificado.',
    'Cargar el calendario de obligaciones anuales con fechas de presentación, con fecha de la norma.',
    'Definir la calculadora de proyección y estados financieros (calculadoraNueva) y su ruta.',
    'Revisar la lección nueva estados-financieros-basicos (borrador).',
  ],
};
