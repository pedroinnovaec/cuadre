import { ACTUARIAL_DEPENDENCIA } from '../actuarial';
import type { Nivel } from '../tipos';

export const DEP_1: Nivel = {
  numero: 1,
  ruta: 'dependencia',
  id: 'bajo-la-base-ingresos-simples',
  titulo: 'Bajo la base: ingresos simples',
  pregunta: '¿Mi ingreso anual está bajo la base exenta del impuesto a la renta?',
  matematica: [
    'Pasar de sueldo mensual a ingreso anual (× 12).',
    'Comparar con un límite y calcular la distancia.',
    'Trabajar con decimales exactos.',
  ],
  ecuador: [
    'Fracción básica exenta de 2026: USD 12.208,00 al año. Confírmala en el SRI antes de usarla.',
    'Qué cuenta como ingreso gravado y qué no, incluidos décimos y utilidades: revisa la norma vigente.',
    'Si tu ingreso anual está bajo la fracción básica, no pagas impuesto a la renta en este nivel.',
  ],
  calculadoras: [],
  lecciones: [],
  parametros: [
    {
      id: 'dep-fraccion-basica-2026',
      nombre: 'Fracción básica exenta del impuesto a la renta 2026',
      valor: 12208,
      unidad: 'USD',
      fuente: 'SRI (tabla anual de impuesto a la renta; citado por Lexis y NMS Law)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: true,
    },
  ],
  reto: {
    id: 'dep-reto-ingreso-base',
    titulo: 'Calcula tu ingreso anual y tu distancia a la base',
    instrucciones: [
      'Anota tu sueldo mensual bruto con los decimales exactos. Ejemplo: USD 510,00.',
      'Multiplica tu sueldo mensual por 12. Ejemplo: USD 510,00 × 12 = USD 6.120,00 al año.',
      'Resta tu ingreso anual de la fracción básica exenta para saber cuánto te falta. Ejemplo: USD 12.208,00 - USD 6.120,00 = USD 6.088,00.',
      'Anota si tienes otras fuentes de ingreso: honorarios, arriendos o ventas.',
      'Repite el cálculo con un sueldo 10 % mayor para ver cuánto te acercas a la base.',
    ],
    entregable:
      'Cuadro con tu ingreso mensual, ingreso anual, fracción básica 2026 y la diferencia en dólares.',
    preguntaTutor:
      'Pregunta para pensar: ¿por qué multiplicamos el sueldo mensual por 12 y no por 13 o 14? Explica qué pagos incluyes en ese cálculo.',
    criterios: [
      'El ingreso anual se calcula desde el sueldo mensual con cifras exactas.',
      'La diferencia con la fracción básica se muestra en dólares.',
      'Explica qué ingresos entran en el cálculo y cuáles no.',
      'El resultado se compara con la fracción básica publicada por el SRI.',
    ],
  },
  ejemploActuarial: ACTUARIAL_DEPENDENCIA[1],
  estado: 'plantilla',
  pendientes: [
    'Confirmar la fracción básica 2026 en el SRI y completar vigenteDesde (verificada sin fecha de vigencia).',
    'Definir si los décimos entran en la base del cálculo, con la norma vigente.',
    'Reemplazar la fuente periodística de la fracción básica por la publicación oficial del SRI.',
  ],
};
