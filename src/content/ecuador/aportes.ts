/** Beneficios del aporte al IESS (contenido editable). Todo por confirmar en iess.gob.ec. Frases cortas: lo visual va primero. */
import type { NombreIcono } from '../../components/Icon';

export interface Beneficio { id: string; icono: NombreIcono; titulo: string; frase: string; detalle: string; ruta?: string }

export const FUENTE_APORTES = 'Ley de Seguridad Social y iess.gob.ec (por confirmar)';

export const BENEFICIOS: Beneficio[] = [
  { id: 'salud', icono: 'familia', titulo: 'Salud', frase: 'Atención médica para ti y tu familia.', detalle: 'Consultas, exámenes y hospital en la red del IESS. Revisa quién de tu familia está cubierto.' },
  { id: 'reserva', icono: 'sueldo', titulo: 'Fondos de reserva', frase: 'Un ahorro que se acumula cada mes.', detalle: 'Con más de un año con el mismo empleador, recibes fondos de reserva. Puedes pedirlos o dejarlos acumulados en el IESS.' },
  { id: 'cesantia', icono: 'candado', titulo: 'Cesantía', frase: 'Un colchón si pierdes el empleo.', detalle: 'Es un fondo del afiliado. También respalda tus préstamos quirografarios.' },
  { id: 'prestamos', icono: 'comision', titulo: 'Préstamos BIESS', frase: 'Quirografario y hipotecario, con tasa baja.', detalle: 'Piden un mínimo de aportes. Simúlalos en «Simula tu crédito».', ruta: '/credito' },
  { id: 'jubilacion', icono: 'reloj', titulo: 'Jubilación', frase: 'Cada aporte suma a tu pensión.', detalle: 'La pensión depende de cuántos años aportas y de tu sueldo. Revisa tus aportes en iess.gob.ec.' },
  { id: 'subsidios', icono: 'hoja', titulo: 'Subsidios', frase: 'Apoyo en enfermedad y maternidad.', detalle: 'Hay un pago por reposo médico y por maternidad si cumples los aportes mínimos.' },
  { id: 'riesgos', icono: 'alerta', titulo: 'Riesgos del trabajo', frase: 'Cobertura si te accidentas trabajando.', detalle: 'Cubre accidentes y enfermedades del trabajo.' },
];
