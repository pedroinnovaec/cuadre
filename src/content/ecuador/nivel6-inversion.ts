import { LECCIONES } from '../lecciones';
import type { Leccion } from '../tipos';
import type { Nivel } from './tipos';

const porId = (id: string): Leccion => {
  const leccion = LECCIONES.find((l) => l.id === id);
  if (!leccion) throw new Error(`Lección no encontrada: ${id}`);
  return leccion;
};

// BORRADOR: lección nueva, revisar antes de publicar.
const vanTir: Leccion = {
  id: 'van-tir',
  titulo: 'VAN y TIR: si la inversión vale más que su costo',
  minutos: 3,
  analogia:
    'Es como decidir si comprar un equipo: pones la plata hoy y recibes ingresos durante años. El VAN trae esos ingresos a valor de hoy.',
  pasos: [
    'Lista los flujos del proyecto: la inversión inicial en negativo y lo que entra cada año en positivo.',
    'Escoge una tasa de descuento: lo mínimo que exiges a tu plata, por ejemplo lo que rinde una alternativa segura.',
    'VAN = suma de cada flujo ÷ (1 + tasa)^años. Si es positivo, el proyecto supera tu tasa.',
    'TIR es la tasa que hace que el VAN sea cero. Si la TIR supera tu tasa de descuento, conviene.',
    'Usa VAN y TIR junto con el ROI y el periodo de recuperación. Ninguno basta por sí solo.',
  ],
  miniCaso: {
    situacion:
      'Un taller en Loja compra un equipo por USD 1.000,00. Espera un flujo neto de USD 420,00 al año durante 3 años y exige una tasa de descuento de 10 %.',
    pregunta: '¿Cuál es el VAN y la TIR aproximada?',
    respuesta:
      'VAN: 420 ÷ 1,10 + 420 ÷ 1,21 + 420 ÷ 1,331 - 1.000 = 381,82 + 347,11 + 315,55 - 1.000 = USD 44,48. Como es positivo, supera el 10 %. La TIR aproximada es 12,5 %.',
  },
  errorComun:
    'Sumar todo lo que entra sin descontar el valor del dinero en el tiempo. Un ingreso dentro de tres años vale menos que hoy.',
  calculadora: '/roi',
};

export const NIVEL_6: Nivel = {
  numero: 6,
  ruta: 'empresa',
  id: 'inversion',
  titulo: 'Invertir y crecer',
  pregunta: '¿Recupero lo que invierto? ¿Dónde pongo mis excedentes?',
  matematica: [
    'ROI.',
    'Periodo de recuperación.',
    'VAN y TIR.',
    'Riesgo y rendimiento.',
  ],
  ecuador: [
    'Bolsas de Valores de Quito y Guayaquil: mercado donde se negocian acciones y renta fija.',
    'Registro Especial Bursátil para pymes: permite a pequeñas empresas acceder al mercado de valores. Confirma sus requisitos antes de usarlo.',
    'Caso de referencia: Waykana, 220 acciones a USD 909,00 en 2021 (por confirmar).',
  ],
  calculadoras: ['/roi'],
  lecciones: [porId('roi'), vanTir],
  parametros: [
    {
      id: 'bolsas-comision-negociacion',
      nombre: 'Comisión de negociación en bolsa',
      valor: null,
      unidad: '%',
      fuente: 'Bolsas de Valores de Quito y Guayaquil',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
    {
      id: 'bolsas-registro-especial-pymes',
      nombre: 'Requisitos del Registro Especial Bursátil para pymes',
      valor: null,
      unidad: 'texto',
      fuente: 'Bolsas de Valores de Quito y Guayaquil (Registro Especial Bursátil)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
  ],
  reto: {
    id: 'reto-evaluar-inversion',
    titulo: 'Evaluar una inversión del negocio y una alternativa en el mercado de valores',
    instrucciones: [
      'Describe una inversión concreta del negocio: un equipo, una remodelación o más inventario.',
      'Estima el flujo de caja neto que genera cada año durante la vida útil que tú definas.',
      'Calcula el ROI, el periodo de recuperación y el VAN con una tasa de descuento escrita.',
      'Busca una alternativa en el mercado de valores o renta fija y anota el rendimiento y el riesgo.',
      'Compara las dos opciones y escribe cuál eliges y por qué.',
    ],
    entregable:
      'Evaluación de la inversión del negocio con ROI, periodo de recuperación y VAN, más una comparación escrita con la alternativa en el mercado de valores.',
    preguntaTutor:
      '¿Qué tasa de descuento usaste y por qué? Explícame cómo decidiste si la inversión vale la pena.',
    criterios: [
      'El flujo de caja de la inversión está descrito con supuestos escritos.',
      'El VAN usa una tasa de descuento justificada.',
      'La comparación incluye rendimiento y riesgo de la alternativa.',
      'La decisión final se apoya en al menos dos indicadores.',
    ],
  },
  estado: 'plantilla',
  pendientes: [
    'Confirmar en las Bolsas de Valores los requisitos vigentes del Registro Especial Bursátil, con fecha.',
    'Confirmar la comisión de negociación vigente de cada bolsa, con fecha.',
    'Verificar el caso Waykana (220 acciones a USD 909 en 2021) con fuente oficial antes de publicarlo.',
    'Revisar la lección nueva van-tir (borrador).',
    'Confirmar quién regula el Registro Especial Bursátil para citar la fuente correcta.',
  ],
};
