import type { ItemChecklist } from './tipos';

// Orientativo. No es asesoría tributaria. Las fechas, tarifas y límites
// dependen de la normativa vigente: confírmelos en el SRI o con un contador.
// Los parámetros de esta lista son editables.

export const CHECKLIST: ItemChecklist[] = [
  {
    id: 'ruc-regimen',
    titulo: 'Tener el RUC y elegir el régimen tributario',
    frecuencia: 'según corresponda',
    explicacion:
      'El RUC es el número con el que el SRI identifica a tu negocio. Según tus ventas, tu tipo de actividad y tus empleados, puedes estar en RIMPE emprendedor, RIMPE negocio popular o en el régimen general. Cada uno tiene obligaciones distintas.',
    verificar:
      'Confirmar en el sitio del SRI (sri.gob.ec) o con un contador en qué régimen corresponde a tu actividad, sus requisitos y sus condiciones vigentes.',
  },
  {
    id: 'facturacion-electronica',
    titulo: 'Emitir facturación electrónica',
    frecuencia: 'cada venta',
    explicacion:
      'Las ventas deben respaldarse con comprobantes electrónicos autorizados por el SRI, según tu régimen y tu actividad. Un comprobante bien emitido protege tanto a ti como a tu cliente.',
    verificar:
      'Confirmar en el SRI qué tipo de comprobante debes emitir, desde cuándo es obligatorio para tu caso y qué datos debe llevar.',
  },
  {
    id: 'retenciones',
    titulo: 'Practicar y declarar retenciones en la fuente',
    frecuencia: 'mensual',
    explicacion:
      'En algunas compras de bienes o servicios, la ley puede pedirte que retengas una parte del pago al proveedor y la entregues al SRI. Las retenciones se registran con su comprobante y se declaran en el período que corresponda.',
    verificar:
      'Confirmar en el SRI qué operaciones están sujetas a retención, los porcentajes vigentes y las fechas de declaración. Los porcentajes de esta lista son editables.',
  },
  {
    id: 'declaracion-iva',
    titulo: 'Declarar el IVA (mensual o semestral)',
    frecuencia: 'según corresponda',
    explicacion:
      'El IVA que cobras en tus ventas y el que pagas en tus compras se declaran al SRI. Dependiendo de tu régimen y de tus características, la declaración puede ser mensual o semestral.',
    verificar:
      'Confirmar en el SRI si tu declaración de IVA es mensual o semestral, la tarifa aplicable y la fecha límite de presentación. La tarifa y las fechas son editables en esta app.',
  },
  {
    id: 'impuesto-renta',
    titulo: 'Declarar el impuesto a la renta anual',
    frecuencia: 'anual',
    explicacion:
      'Una vez al año se declara la utilidad del negocio, después de restar los gastos que la ley permite deducir. Por eso es clave llevar bien los comprobantes de todo el año.',
    verificar:
      'Confirmar en el SRI la tarifa vigente, los gastos deducibles y el plazo de presentación para tu caso. Estos parámetros son editables en esta app.',
  },
  {
    id: 'calendario-noveno-digito',
    titulo: 'Revisar el calendario según el noveno dígito del RUC',
    frecuencia: 'según corresponda',
    explicacion:
      'El SRI asigna las fechas de varias declaraciones según el noveno dígito del RUC. Ubica ese dígito y anótalo en tu calendario para no atrasarte.',
    verificar:
      'Confirmar en el sitio del SRI la tabla de fechas vigente para tu noveno dígito. Las fechas no están fijadas en esta app y pueden cambiar.',
  },
  {
    id: 'anexos',
    titulo: 'Presentar los anexos informativos',
    frecuencia: 'mensual',
    explicacion:
      'Además de la declaración, el SRI pide anexos con el detalle de tus compras y ventas, como el Anexo Transaccional Simplificado (ATS). Si los datos no cuadran con la declaración, pueden generar observaciones.',
    verificar:
      'Confirmar en el SRI qué anexos te corresponden, su periodicidad y las fechas de entrega.',
  },
  {
    id: 'conservar-comprobantes',
    titulo: 'Conservar los comprobantes',
    frecuencia: 'cada venta',
    explicacion:
      'Guarda facturas, notas de venta, comprobantes de retención y recibos de gastos, tanto los físicos como los digitales. Sin respaldo, un gasto puede no ser deducible.',
    verificar:
      'Confirmar con el SRI o con un contador el plazo de conservación que exige la normativa vigente y el formato aceptado.',
  },
  {
    id: 'separar-cuentas',
    titulo: 'Separar las cuentas del negocio y las personales',
    frecuencia: 'mensual',
    explicacion:
      'Usa una cuenta bancaria solo para el negocio. Así es más fácil saber cuánto ganó el negocio, cuadrar la caja y responder si el SRI te pide información.',
    verificar:
      'Revisar con tu contador si conviene tener una cuenta separada y cómo registrar los retiros personales para tu régimen.',
  },
  {
    id: 'afiliacion-iess',
    titulo: 'Afiliar a los empleados al IESS',
    frecuencia: 'mensual',
    explicacion:
      'Si tienes empleados, la ley exige afiliarlos al IESS desde el inicio de su relación laboral. Cada mes se reportan los aportes del empleado y del empleador.',
    verificar:
      'Confirmar en el sitio del IESS (iess.gob.ec) o con un contador los porcentajes de aporte vigentes, las fechas de pago y las obligaciones de tu caso. Los porcentajes son editables en esta app.',
  },
];
