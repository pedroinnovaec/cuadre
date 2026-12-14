import type { Nivel } from '../tipos';
import { DEP_0 } from './nivel0';
import { DEP_1 } from './nivel1';
import { DEP_2 } from './nivel2';
import { DEP_3 } from './nivel3';
import { DEP_4 } from './nivel4';
import { DEP_5 } from './nivel5';
import { DEP_6 } from './nivel6';
import { DEP_7 } from './nivel7';

/** Ruta de relación de dependencia: niveles 0 a 7, de menor a mayor. */
export const NIVELES_DEPENDENCIA: Nivel[] = [DEP_0, DEP_1, DEP_2, DEP_3, DEP_4, DEP_5, DEP_6, DEP_7];
