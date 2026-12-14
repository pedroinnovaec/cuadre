import { ACTUARIAL_EMPRESA } from './actuarial';
import type { Nivel } from './tipos';

export const NIVEL_0: Nivel = {
  numero: 0,
  ruta: 'empresa',
  id: 'ruc-patente',
  titulo: 'RUC y patente',
  pregunta: '¿Qué papeles necesito para empezar a vender legalmente?',
  matematica: [
    'Sumar los costos de arranque: RUC, patente y permisos.',
    'Comparar costos anuales entre municipios.',
    'Repartir pagos por mes para tu flujo de caja.',
  ],
  ecuador: [
    'RUC: número de identificación de tu negocio ante el SRI. Sin RUC no puedes emitir facturas.',
    'Patente municipal: la cobra tu municipio. El monto y los plazos: por confirmar.',
    'Permisos locales según tu actividad: revisa con tu municipio qué te aplica (por confirmar).',
    'Facturar: estás obligado según tu actividad y tu régimen. Confirma en el SRI.',
  ],
  calculadoras: [],
  lecciones: [],
  parametros: [
    {
      id: 'empresa-ruc-requisitos',
      nombre: 'Requisitos y pasos para obtener el RUC',
      valor: null,
      unidad: 'texto',
      fuente: 'SRI (Servicio de Rentas Internas)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
    {
      id: 'empresa-patente-costo-plazo',
      nombre: 'Costo y plazo de la patente municipal',
      valor: null,
      unidad: 'texto',
      fuente: 'Municipio correspondiente (por confirmar)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
    {
      id: 'empresa-permisos-locales',
      nombre: 'Permisos locales según la actividad',
      valor: null,
      unidad: 'texto',
      fuente: 'Municipio y entidades competentes (por confirmar)',
      vigenteDesde: null,
      revisarAntesDe: '2027-12-14',
      verificado: false,
    },
  ],
  reto: {
    id: 'emp-reto-ruc-patente',
    titulo: 'Lista de papeles para empezar a vender',
    instrucciones: [
      'Escribe tu actividad económica con tus palabras. Ejemplo: venta de comida preparada.',
      'Anota qué papeles pide el SRI para tu RUC y en qué municipio venderás.',
      'Pregunta en tu municipio el costo y el plazo de la patente para tu actividad, y anótalos con la fecha.',
      'Marca qué permisos locales te piden según tu actividad.',
      'Decide si tus primeras ventas exigen factura y qué comprobante usarás.',
    ],
    entregable:
      'Lista de trámites con costo y plazo confirmados (o pendientes), municipio, permisos y la decisión sobre facturación.',
    preguntaTutor:
      'Pregunta para pensar: ¿qué pasaría con tus ventas si empiezas a vender sin RUC ni patente? Explica qué riesgos ves.',
    criterios: [
      'Cada trámite tiene una institución responsable.',
      'Costos y plazos aparecen solo cuando están confirmados en fuente oficial.',
      'La lista de permisos corresponde a tu actividad y a tu municipio.',
      'Se indica cuándo el negocio está obligado a facturar.',
    ],
  },
  ejemploActuarial: ACTUARIAL_EMPRESA[0],
  estado: 'plantilla',
  pendientes: [
    'Cargar costo y plazo de patente por municipio, con fuente y fecha.',
    'Confirmar permisos locales por actividad.',
    'Confirmar en el SRI los requisitos del RUC y la obligación de facturar.',
  ],
};
