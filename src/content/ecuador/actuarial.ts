/**
 * Ejemplo actuarial de cada nivel (probabilidad, riesgo, valor presente, interés compuesto...).
 * Las cifras son ILUSTRATIVAS; las tablas reales (mortalidad, siniestralidad, sanciones) se cargan y verifican aparte.
 * El `nombre` se muestra entre paréntesis en el título del nivel.
 */
import type { EjemploActuarial } from './tipos';

export const ACTUARIAL_DEPENDENCIA: EjemploActuarial[] = [
  { nivel: 0, nombre: "Dólar de hoy, dólar de mañana", ejemplo: "Valor presente con inflación: con inflación de 3 % anual, USD 100 de dentro de un año valen hoy 100 ÷ 1,03 ≈ USD 97,09. Sirve para entender por qué tu sueldo debe subir cada año solo para quedar igual.", formula: "VP = VF ÷ (1 + i)^n" },
  { nivel: 1, nombre: "Riesgo de perder el empleo", ejemplo: "Valor esperado del ingreso: si ganas USD 9.600 al año y hay 5 % de probabilidad de quedarte sin empleo todo el año, el ingreso esperado es 9.600 × 0,95 = USD 9.120 (cifras ilustrativas). Introduce probabilidad y por qué existe el colchón de emergencia.", formula: "E[X] = Σ p × valor" },
  { nivel: 2, nombre: "Prima justa de un seguro de salud", ejemplo: "Con 10 % de probabilidad de un gasto médico de USD 2.000, el costo esperado es 0,10 × 2.000 = USD 200. Una prima mayor incluye gastos y ganancia del asegurador. Conecta con gastos personales de salud y cargas familiares.", formula: "Prima justa = probabilidad × monto" },
  { nivel: 3, nombre: "Tablas de vida y jubilación", ejemplo: "Probabilidad de sobrevivir y valor presente de una pensión: se descuenta cada pago por interés y por la probabilidad de seguir vivo. Usa las tablas de mortalidad oficiales (por cargar y verificar). Conecta con aportes al IESS y fondos de reserva.", formula: "Renta vitalicia = Σ v^k × (prob. de estar vivo en k)" },
  { nivel: 4, nombre: "Relación deuda-ingreso", ejemplo: "Riesgo de sobreendeudamiento: si ganas USD 1.000 al mes y pagas USD 350 en cuotas, tu relación deuda-ingreso es 35 %. Define con Pablo el umbral de alerta (editable).", formula: "Cuotas ÷ ingreso mensual" },
  { nivel: 5, nombre: "Interés compuesto de una tarjeta", ejemplo: "Un saldo de USD 1.000 al 2 % mensual sin pagar crece a 1.000 × 1,02^12 ≈ USD 1.268,24 en un año: tasa efectiva anual ≈ 26,82 %. Muestra por qué la tasa nominal engaña.", formula: "TEA = (1 + i)^12 − 1" },
  { nivel: 6, nombre: "Escenarios y valor esperado", ejemplo: "Una inversión rinde +20 % con 70 % de probabilidad y −30 % con 30 %: rendimiento esperado = 0,7 × 20 − 0,3 × 30 = 5 %. Se mide también el peor caso.", formula: "E = Σ p × rendimiento" },
  { nivel: 7, nombre: "Ahorro programado y jubilación", ejemplo: "Ahorrar USD 100 al mes durante 20 años al 5 % anual acumula ≈ USD 41.000 (ilustrativo), de los cuales solo USD 24.000 son aportes. Conecta con aportes y derechos de jubilación.", formula: "VF = cuota × ((1 + i)^n − 1) ÷ i" },
];

/** Ruta Empresa propia: niveles 0 a 7 (el 0, RUC y patente, aún no existe en la app). */
export const ACTUARIAL_EMPRESA: EjemploActuarial[] = [
  { nivel: 0, nombre: "Supervivencia del negocio", ejemplo: "Tabla de supervivencia simple: de 100 negocios nuevos, cuántos siguen abiertos al mes 12. Se calcula la probabilidad de sobrevivir el primer año con datos reales que se cargarán y verificarán (sin cifra por ahora).", formula: "P(sobrevivir) = vivos al final ÷ vivos al inicio" },
  { nivel: 1, nombre: "Merma esperada", ejemplo: "Si el 3 % de tu producto se daña y cuesta USD 6, tu costo real esperado por unidad vendible es 6 × 1,03 ≈ USD 6,18. Se fija el precio con ese costo, no con el de la factura.", formula: "Costo esperado = costo × (1 + merma)" },
  { nivel: 2, nombre: "Riesgo de proveedor", ejemplo: "Con 20 % de probabilidad de retraso y una pérdida de USD 150 en ventas, el costo esperado del retraso es USD 30 por pedido. Compara proveedor barato y poco confiable con uno más caro y puntual.", formula: "Pérdida esperada = probabilidad × pérdida" },
  { nivel: 3, nombre: "Variabilidad de ventas", ejemplo: "Si vendes en promedio 100 unidades al mes con desviación de 20 y tu equilibrio es 80, estás a una desviación: la probabilidad de caer bajo el equilibrio es ≈ 16 % (curva normal, ilustrativo).", formula: "z = (equilibrio − promedio) ÷ desviación" },
  { nivel: 4, nombre: "Costo esperado de incumplir", ejemplo: "Si hay 30 % de probabilidad de atrasarte en una declaración y la sanción es de USD 100, el costo esperado es USD 30, además de intereses y problemas. Las sanciones reales se cargan y verifican con el SRI e IESS.", formula: "Costo esperado = probabilidad × sanción" },
  { nivel: 5, nombre: "Cobertura de deuda", ejemplo: "Un negocio genera USD 1.200 al mes y paga cuotas de USD 800: cobertura = 1,5. Menos de 1 significa que no alcanza. Agrega interés compuesto y tabla de amortización.", formula: "Cobertura = flujo operativo ÷ cuotas" },
  { nivel: 6, nombre: "VAN frente a ROI", ejemplo: "Invertir USD 1.500 y recibir USD 600 por año durante 3 años da ROI de 20 %, pero con tasa de 12 % el VAN es ≈ −USD 59: el dinero llega tarde. Enseña por qué el ROI solo no basta.", formula: "VAN = −inversión + Σ flujo ÷ (1 + r)^t" },
  { nivel: 7, nombre: "Escenarios y capital de riesgo", ejemplo: "Proyección a 3 años con utilidades de −2.000, 3.000 y 8.000 con probabilidades 25 %, 50 % y 25 %: utilidad esperada = USD 3.000. Define cuánto capital reservar para el peor escenario.", formula: "E = Σ p × utilidad" },
];
