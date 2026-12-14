import type { Nivel, ParametroNormativo } from './tipos';
import { NIVEL_0 } from './nivel0-ruc-patente';
import { NIVEL_1 } from './nivel1-idea';
import { NIVEL_2 } from './nivel2-proveedores';
import { NIVEL_3 } from './nivel3-equilibrio';
import { NIVEL_4 } from './nivel4-formalizacion';
import { NIVEL_5 } from './nivel5-financiamiento';
import { NIVEL_6 } from './nivel6-inversion';
import { NIVEL_7 } from './nivel7-sas';
import { ACTUARIAL_EMPRESA } from './actuarial';
import { NIVELES_DEPENDENCIA } from './dependencia';

export { ACTUARIAL_DEPENDENCIA, ACTUARIAL_EMPRESA } from './actuarial';
export { NIVELES_DEPENDENCIA } from './dependencia';

/** Ruta Empresa propia: los 8 niveles, del 0 (RUC y patente) al 7 (SAS), de menor a mayor. */
export const NIVELES: Nivel[] = [NIVEL_0, NIVEL_1, NIVEL_2, NIVEL_3, NIVEL_4, NIVEL_5, NIVEL_6, NIVEL_7]
  .map((n) => ({ ...n, ejemploActuarial: ACTUARIAL_EMPRESA[n.numero] }))
  .sort((a, b) => a.numero - b.numero);

/** Las dos rutas de aprendizaje con sus niveles. */
export const RUTAS = { dependencia: NIVELES_DEPENDENCIA, empresa: NIVELES };

/** Todos los parámetros normativos de ambas rutas, en una sola lista. */
export const PARAMETROS: ParametroNormativo[] = [...NIVELES, ...NIVELES_DEPENDENCIA].flatMap((n) => n.parametros);
