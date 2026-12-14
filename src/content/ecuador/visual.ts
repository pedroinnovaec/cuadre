/**
 * Capa principal (visual) de cada nivel: título corto, una frase y nombre del nodo en la ruta.
 * Límites: título ≤ 5 palabras, frase ≤ 12 palabras, nodo ≤ 3 palabras (los comprueba visual.test.ts).
 */
export type RutaVisualId = 'dependencia' | 'empresa';

export interface TextoVisual {
  /** Título de la pantalla del nivel (≤ 5 palabras). */
  titulo: string;
  /** Nombre en el nodo de la ruta (≤ 3 palabras). */
  nodo: string;
  /** Una sola frase bajo el diagrama (≤ 12 palabras). */
  frase: string;
}

export const TEXTOS_VISUALES: Record<RutaVisualId, TextoVisual[]> = {
  dependencia: [
    { titulo: 'El vocabulario', nodo: 'Vocabulario', frase: 'Palabras de tu rol de pagos.' },
    { titulo: 'Tu sueldo y el límite', nodo: 'Sueldo y límite', frase: 'Bajo el límite, no pagas renta.' },
    { titulo: 'Cargas familiares', nodo: 'Cargas', frase: 'Más cargas, más gastos deducibles.' },
    { titulo: 'Aportes y beneficios', nodo: 'Beneficios', frase: 'Del sueldo sale el IESS; otros suman.' },
    { titulo: 'Cruzas el límite', nodo: 'Primer tramo', frase: 'Declaras: solo el exceso paga.' },
    { titulo: 'Tramos medios', nodo: 'Tramos medios', frase: 'Cada escalón paga un poco más.' },
    { titulo: 'Tramos altos', nodo: 'Tramos altos', frase: 'Subes: el impuesto crece por partes.' },
    { titulo: 'Lo más alto', nodo: 'Lo más alto', frase: 'Aquí conviene un contador.' },
  ],
  empresa: [
    { titulo: 'RUC y patente', nodo: 'RUC y patente', frase: 'Dos papeles para vender legal.' },
    { titulo: 'Precio y margen', nodo: 'Precio y margen', frase: 'Del precio: costo, ganancia e IVA.' },
    { titulo: 'Compras y plazos', nodo: 'Compras y plazos', frase: 'Pagas, vendes, cobras: ¿cuánto esperas?' },
    { titulo: 'Punto de equilibrio', nodo: 'Equilibrio', frase: 'Bajo la línea pierdes; sobre ganas.' },
    { titulo: 'Tu régimen', nodo: 'Régimen', frase: 'Tus ventas definen cómo tributas.' },
    { titulo: 'El dinero crece', nodo: 'Interés', frase: 'El interés crece sobre interés.' },
    { titulo: 'Invertir con VAN', nodo: 'Invertir', frase: 'VAN positivo: vale la pena.' },
    { titulo: 'Camino a la SAS', nodo: 'Hacia la SAS', frase: 'Cuatro etapas para crecer.' },
  ],
};

export const textoVisual = (ruta: RutaVisualId, numero: number): TextoVisual => TEXTOS_VISUALES[ruta][numero];

/** Rutas: nombre corto (≤ 3 palabras) para las tarjetas. */
export const RUTAS_VISUALES: Record<RutaVisualId, { nombre: string; boton: string }> = {
  dependencia: { nombre: 'Con sueldo', boton: 'Mi sueldo' },
  empresa: { nombre: 'Mi negocio', boton: 'Mis ventas' },
};
