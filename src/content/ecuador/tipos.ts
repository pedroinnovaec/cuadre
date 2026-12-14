import type { Leccion } from '../tipos';

/** Parámetro normativo EDITABLE (monto, tasa, fecha...). Cada uno debe poder revisarse al menos una vez al año. */
export interface ParametroNormativo {
  id: string;                 // ej. 'rimpe-np-tope-anual'
  nombre: string;             // ej. 'Tope anual RIMPE Negocio Popular'
  valor: number | string | null; // null = por cargar
  unidad: 'USD' | '%' | 'dias' | 'texto' | 'fecha';
  fuente: string;             // entidad y documento o URL oficial (SRI, IESS, Superintendencia de Compañías...)
  vigenteDesde: string | null; // 'AAAA-MM-DD'
  revisarAntesDe: string | null;
  verificado: boolean;        // false hasta que una persona lo confirme
}

export interface EjemploActuarial {
  nivel: number;       // 0 a 7
  nombre: string;      // va entre paréntesis en el título del nivel
  ejemplo: string;     // caso corto con números ilustrativos
  formula: string;
}

export interface Reto {
  id: string;
  titulo: string;
  instrucciones: string[];    // pasos con los números del propio negocio
  /** Entregable que se guarda en el plan financiero final. */
  entregable: string;
  /** Pregunta socrática del tutor: pide al usuario explicar su razonamiento. */
  preguntaTutor: string;
  /** Criterios para aprobar el nivel (comprobables). */
  criterios: string[];
}

export type EstadoContenido = 'plantilla' | 'borrador' | 'revisado';

export interface Nivel {
  numero: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
  /** Ruta a la que pertenece. Las plantillas existentes son de 'empresa'. */
  ruta?: 'dependencia' | 'empresa';
  id: string;                 // 'idea', 'proveedores', ...
  titulo: string;
  pregunta: string;           // pregunta del emprendedor
  matematica: string[];       // qué matemática aprende
  ecuador: string[];          // normativa y contexto de Ecuador
  calculadoras: string[];     // rutas, ej. ['/precio']; vacías si es "Nueva"
  calculadoraNueva?: string;  // 'amortización', 'proyección y estados financieros'
  lecciones: Leccion[];       // las de src/content/lecciones.ts que correspondan + nuevas
  parametros: ParametroNormativo[];
  reto: Reto;
  /** Ejemplo actuarial del nivel (ver actuarial.ts). */
  ejemploActuarial?: EjemploActuarial;
  estado: EstadoContenido;
  /** Notas para quien cargue contenido luego. */
  pendientes: string[];
}
