export interface Leccion {
  id: string;
  titulo: string;
  minutos: 3;
  /** Analogía cotidiana en 1-2 frases. */
  analogia: string;
  /** 3 a 5 párrafos cortos. */
  pasos: string[];
  /** Mini-caso con números de un negocio ecuatoriano típico (tienda, cafetería, taller...). */
  miniCaso: { situacion: string; pregunta: string; respuesta: string };
  errorComun: string;
  /** Ruta de la calculadora relacionada, ej. '/precio'. */
  calculadora?: string;
}

export interface ItemChecklist {
  id: string;
  titulo: string;
  /** Frecuencia: 'mensual' | 'anual' | 'cada venta' | 'según corresponda' */
  frecuencia: string;
  explicacion: string;
  /** Qué debe verificar el usuario en el SRI o con su contador. */
  verificar: string;
}
