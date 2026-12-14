import type { Leccion } from './tipos';

export const LECCIONES: Leccion[] = [
  {
    id: 'margen-bruto',
    titulo: 'Margen bruto y margen sobre costo',
    minutos: 3,
    analogia:
      'Compras un pollo a USD 6,00 y lo vendes a USD 10,00. La ganancia se puede medir sobre el precio o sobre el costo.',
    pasos: [
      'Margen bruto: ganancia dividida entre el precio de venta. Fórmula: (precio - costo) ÷ precio.',
      'Margen sobre costo (markup): ganancia dividida entre el costo. Fórmula: (precio - costo) ÷ costo.',
      'Con el pollo: 4 ÷ 10 = 40 % de margen bruto; 4 ÷ 6 = 66,7 % sobre costo.',
      'Cuidado: subir 40 % sobre el costo no da 40 % de margen bruto, sino 28,6 %.',
      'Antes de poner precio, usa la calculadora de precios para ver los dos números.',
    ],
    miniCaso: {
      situacion:
        'Una tienda de barrio en Guayaquil compra un litro de aceite a USD 4,00 y lo vende a USD 6,00.',
      pregunta: '¿Cuál es el margen bruto y cuál el margen sobre costo?',
      respuesta:
        'Ganancia por litro: USD 6,00 - USD 4,00 = USD 2,00. Margen bruto: 2 ÷ 6 = 33,3 %. Margen sobre costo: 2 ÷ 4 = 50 %. Son dos formas de medir los mismos USD 2,00.',
    },
    errorComun:
      'Subir el precio “un 50 %” sobre el costo y creer que el margen bruto también es 50 %. En el ejemplo da 33,3 %.',
    calculadora: '/precio',
  },
  {
    id: 'punto-equilibrio',
    titulo: 'Punto de equilibrio: cuántos vender para no perder',
    minutos: 3,
    analogia:
      'Es como juntar el arriendo del mes: mientras no lo cubras, no te queda nada para ti. Es el punto donde ya no pierdes.',
    pasos: [
      'Costos fijos: lo que pagas aunque no vendas, como arriendo, luz, internet o un sueldo fijo.',
      'Costos variables: lo que sube o baja con cada venta, como café, leche y vaso de cada taza.',
      'Margen por venta = precio de venta - costo variable de esa venta.',
      'Punto de equilibrio = costos fijos del mes ÷ margen por venta: es la cantidad que te deja en cero.',
      'Todo lo que vendas después de ese número ya es ganancia.',
    ],
    miniCaso: {
      situacion:
        'Una cafetería en Quito tiene costos fijos de USD 900,00 al mes (arriendo, luz, internet y sueldo de quien atiende). Cada café se vende a USD 2,50 y cuesta USD 0,90 en café, leche y vaso.',
      pregunta: '¿Cuántos cafés debe vender al mes para no perder?',
      respuesta:
        'Margen por café: USD 2,50 - USD 0,90 = USD 1,60. Punto de equilibrio: USD 900 ÷ USD 1,60 = 562,5, es decir, 563 cafés al mes. Si abre 30 días, son unos 19 cafés al día.',
    },
    errorComun:
      'Creer que el mes “se vendió bien” y ya hay ganancia, sin haber restado antes los costos fijos como arriendo y luz.',
    calculadora: '/equilibrio',
  },
  {
    id: 'flujo-caja',
    titulo: 'Flujo de caja y días de supervivencia',
    minutos: 3,
    analogia:
      'Es como el tanque de gasolina: sin combustible no avanzas. El flujo de caja es la plata que entra y sale de verdad.',
    pasos: [
      'Caja disponible: la plata que tienes hoy en efectivo y en la cuenta bancaria del negocio.',
      'Flujo de caja: lo que entra menos lo que sale en un período. Puede ser negativo aunque vendas mucho.',
      'Gasto diario promedio = lo que sale en un mes ÷ 30.',
      'Días de supervivencia = caja disponible ÷ gasto diario: cuántos días pagas cuentas sin ingresos.',
      'Revísalo cada semana. Si los días bajan de lo que necesitas para pagar proveedores y sueldos, actúa.',
    ],
    miniCaso: {
      situacion:
        'Un taller mecánico en Guayaquil tiene USD 1.800,00 en caja. En promedio salen USD 1.200,00 al mes en sueldos, arriendo, repuestos y servicios básicos.',
      pregunta: '¿Cuántos días puede seguir abierto solo con esa caja, si no entra ni un dólar?',
      respuesta:
        'Gasto diario: USD 1.200 ÷ 30 = USD 40. Días de supervivencia: USD 1.800 ÷ USD 40 = 45 días.',
    },
    errorComun:
      'Confundir ganancia con caja. El taller puede facturar USD 3.000,00 al mes, pero si el cliente paga a 60 días, la caja puede quedar vacía.',
    calculadora: '/flujo',
  },
  {
    id: 'capital-trabajo',
    titulo: 'Capital de trabajo: la plata para mover el negocio',
    minutos: 3,
    analogia:
      'Es la plata de la billetera para el día a día: almuerzo, gasolina y gastos antes del próximo pago.',
    pasos: [
      'Activos corrientes: lo que se convierte en plata en menos de un año: caja, bancos, mercadería y fiados por cobrar.',
      'Pasivos corrientes: lo que debes pagar en menos de un año: proveedores, préstamos cortos, impuestos y sueldos.',
      'Capital de trabajo = activos corrientes - pasivos corrientes.',
      'Si es positivo, cubres tus deudas cortas. Si es negativo, dependes de prestar o vender rápido.',
      'Haz la cuenta cada mes. La mercadería que no se mueve es plata que podrías usar en otra cosa.',
    ],
    miniCaso: {
      situacion:
        'Una tienda de barrio en Quito tiene USD 300,00 en caja, USD 1.500,00 en mercadería y USD 200,00 en fiados por cobrar. Debe USD 1.100,00 a proveedores y USD 200,00 de otras deudas cortas.',
      pregunta: '¿Cuál es su capital de trabajo?',
      respuesta:
        'Activos corrientes: USD 300 + USD 1.500 + USD 200 = USD 2.000. Pasivos corrientes: USD 1.100 + USD 200 = USD 1.300. Capital de trabajo: USD 2.000 - USD 1.300 = USD 700.',
    },
    errorComun:
      'Contar los fiados como si ya fueran plata en caja y gastar algo que todavía no ha entrado. Si el cliente no paga, nunca llega.',
  },
  {
    id: 'roi',
    titulo: 'ROI: ¿vale la pena esta compra?',
    minutos: 3,
    analogia:
      'Es como prestar USD 100,00 y recibir USD 120,00: ganaste el 20 %. El ROI mide lo mismo para una compra del negocio.',
    pasos: [
      'Anota cuánto cuesta la inversión: la máquina, el equipo o la remodelación.',
      'Anota la ganancia neta del periodo: lo que genera la inversión menos lo que cuesta usarla (luz, mantenimiento, repuestos).',
      'ROI = ganancia neta del periodo ÷ inversión, por 100 para verlo en porcentaje.',
      'Ejemplo del primer año: USD 600,00 ÷ USD 1.500,00 = 0,40, o 40 % en ese año.',
      'Compara con otras opciones y mira el tiempo de recuperación: inversión ÷ ganancia anual, aquí 2,5 años.',
    ],
    miniCaso: {
      situacion:
        'Un taller en Quito compra una máquina de soldar por USD 1.500,00. Con ella acepta más trabajos y obtiene USD 600,00 de ganancia neta en el primer año, ya descontada la luz y los electrodos.',
      pregunta: '¿Cuál es el ROI del primer año y en cuánto tiempo recupera la inversión?',
      respuesta:
        'ROI del primer año: USD 600 ÷ USD 1.500 = 0,40, es decir, 40 %. Tiempo de recuperación: USD 1.500 ÷ USD 600 = 2,5 años.',
    },
    errorComun:
      'Contar todo lo facturado como ganancia. Si la máquina factura USD 3.000,00 pero cuesta USD 2.400,00 en materiales y luz, la ganancia es USD 600,00.',
    calculadora: '/roi',
  },
  {
    id: 'compras-reorden',
    titulo: 'Orden de compra y punto de reorden',
    minutos: 3,
    analogia:
      'Es como hacer la lista del mercado antes de que la nevera se quede vacía, no cuando ya no hay nada.',
    pasos: [
      'Mira cuántas unidades vendes en promedio por día de cada producto.',
      'Anota cuántos días tarda el proveedor en entregar desde que haces el pedido.',
      'Define un stock de seguridad: unidades extra para cubrir retrasos o ventas inesperadas.',
      'Punto de reorden = venta diaria × días de entrega + stock de seguridad. Cuando llegues a ese número, pide.',
      'Haz siempre una orden de compra escrita: producto, cantidad, precio y fecha de entrega.',
    ],
    miniCaso: {
      situacion:
        'Una tienda en Guayaquil vende en promedio 10 botellas de aceite al día. El proveedor tarda 3 días en entregar y el dueño quiere 20 botellas de reserva por si hay retrasos.',
      pregunta: '¿En qué nivel de inventario debe hacer el pedido?',
      respuesta:
        'Punto de reorden: (10 × 3) + 20 = 50 botellas. Cuando queden 50, pide. Al llegar el pedido, todavía le quedarán 20 de reserva.',
    },
    errorComun:
      'Esperar a que se acabe el producto para comprar, o comprar cantidades enormes “por el descuento”, y dejar la plata atrapada en los estantes.',
    calculadora: '/compras',
  },
  {
    id: 'rotacion-inventario',
    titulo: 'Rotación de inventario: que la mercadería no se quede quieta',
    minutos: 3,
    analogia:
      'Como el pan: si se vende temprano sale fresco y deja plata. La mercadería que no se vende es plata dormida.',
    pasos: [
      'Costo de lo vendido: lo que te costó la mercadería que sí salió a la venta en el mes.',
      'Inventario promedio = (inventario al inicio del mes + inventario al final del mes) ÷ 2.',
      'Rotación = costo de lo vendido ÷ inventario promedio: cuántas veces se renueva tu stock en el mes.',
      'Días de inventario = 30 ÷ rotación mensual. Mientras menos días, más rápido se mueve tu plata.',
      'Si un producto se queda mucho tiempo, compra menos, haz una promoción o deja de venderlo.',
    ],
    miniCaso: {
      situacion:
        'Una tienda en Quito tiene un costo de lo vendido de USD 3.000,00 al mes. Al inicio del mes tenía USD 1.800,00 en mercadería y al final tiene USD 1.200,00.',
      pregunta: '¿Cuántas veces rota el inventario al mes y cuántos días dura en promedio?',
      respuesta:
        'Inventario promedio: (USD 1.800 + USD 1.200) ÷ 2 = USD 1.500. Rotación: USD 3.000 ÷ USD 1.500 = 2 veces al mes. Días de inventario: 30 ÷ 2 = 15 días.',
    },
    errorComun:
      'Comprar mucho para aprovechar un descuento, o por miedo a quedarse sin producto, y que lo no vendido se dañe o caduque.',
  },
  {
    id: 'separar-finanzas',
    titulo: 'Separar la plata personal de la del negocio',
    minutos: 3,
    analogia:
      'Es como cocinar el almuerzo de casa y las sopas para vender en la misma olla: no sabes cuánto costó cada plato.',
    pasos: [
      'Abre una cuenta bancaria solo para el negocio y usa esa cuenta para todo lo del negocio.',
      'Define un sueldo fijo para ti y pásalo a tu cuenta personal cada mes.',
      'No saques plata de la caja para gastos de la casa sin anotarlo.',
      'Calcula tu utilidad real: ventas - costo de la mercadería - gastos del negocio.',
      'Cada mes compara lo que retiras con la utilidad. Si retiras más, la caja se va agotando.',
    ],
    miniCaso: {
      situacion:
        'Una tienda de barrio en Guayaquil vende USD 2.000,00 en el mes. La mercadería le costó USD 1.200,00 y los gastos del local (luz, arriendo, fundas) USD 500,00. El dueño se lleva USD 600,00 de la caja para la casa sin anotarlo.',
      pregunta: '¿Cuánto ganó realmente el negocio y qué pasó con la caja?',
      respuesta:
        'Utilidad real: USD 2.000 - USD 1.200 - USD 500 = USD 300. El dueño se llevó USD 600, es decir, USD 300 más de lo que ganó el negocio. Esos USD 300 salieron de la plata que la tienda necesita para reponer mercadería.',
    },
    errorComun:
      'Pagar la compra del mercado o la luz de casa con la caja del negocio. Luego no hay plata para reponer.',
  },
];
