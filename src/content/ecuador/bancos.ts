/**
 * Entidades y productos de crédito (DATOS EDITABLES). Las tasas cambian cada mes:
 * confirma siempre en la entidad. null = sin cifra confirmada.
 */
import type { ParametroNulo } from '../../core/bancos';

export type TipoTasa = 'tope BCE' | 'tasa de la entidad' | 'sin cifra';

export interface ProductoCredito {
  id: string;
  nombre: string;
  segmento: string;
  tipoTasa: TipoTasa;
  tasaEfectivaAnual: ParametroNulo; // en fracción: 0.2205 = 22,05 %
  plazoMaxMeses: ParametroNulo;
  montoMin: ParametroNulo;
  montoMax: ParametroNulo;
  fuente: string;
  vigencia: string;
  nota: string;
}

export interface EntidadFinanciera { id: string; nombre: string; productos: ProductoCredito[] }

export const VIGENCIA_TASAS = 'marzo 2026';
export const AVISO_TASAS = 'Las tasas cambian cada mes. Esto es una simulación: confirma la tasa y el costo total con la entidad.';

const URL_PRODUBANCO = 'https://www.produbanco.com.ec/media/m0big4ve/tasas-25-mar-2026.pdf';
const SIN = (f: string): ParametroNulo => ({ valor: null, fuente: f, verificado: false });
const nulos = (f: string) => ({ plazoMaxMeses: SIN(f), montoMin: SIN(f), montoMax: SIN(f) });

const tope = (id: string, nombre: string, segmento: string, tea: number): ProductoCredito => ({
  id, nombre, segmento, tipoTasa: 'tope BCE',
  tasaEfectivaAnual: { valor: tea, fuente: `Tasas máximas BCE marzo 2026, publicadas por Produbanco (${URL_PRODUBANCO})`, verificado: true },
  ...nulos('Sin cifra confirmada: consulta a la entidad'),
  fuente: URL_PRODUBANCO, vigencia: VIGENCIA_TASAS,
  nota: 'Es el TOPE máximo del BCE para este segmento, no la tasa que ofrece la entidad. La tuya puede ser menor.',
});

const PRODUBANCO: EntidadFinanciera = {
  id: 'produbanco', nombre: 'Produbanco',
  productos: [
    tope('produbanco-pymes', 'Productivo PYMES', 'Productivo pymes', 0.107),
    tope('produbanco-consumo', 'Consumo', 'Consumo', 0.1677),
    tope('produbanco-micro-ampliada', 'Microcrédito acumulación ampliada', 'Microcrédito', 0.2205),
    tope('produbanco-micro-simple', 'Microcrédito acumulación simple', 'Microcrédito', 0.2489),
    tope('produbanco-micro-minorista', 'Microcrédito minorista', 'Microcrédito', 0.2823),
  ],
};

const FUENTE_JEP = 'Cooperativa JEP, costos financieros marzo 2026 (jep.coop)';
const jep = (id: string, nominal: number, efectiva: number): ProductoCredito => ({
  id, nombre: `Crédito con tasa nominal ${(nominal * 100).toFixed(2).replace('.', ',')} %`, segmento: 'Por confirmar',
  tipoTasa: 'tasa de la entidad',
  tasaEfectivaAnual: { valor: efectiva, fuente: FUENTE_JEP, verificado: false },
  ...nulos('Sin cifra confirmada: consulta a la cooperativa'),
  fuente: FUENTE_JEP, vigencia: VIGENCIA_TASAS,
  nota: 'El documento no dice con claridad a qué producto corresponde esta tasa: confirma el producto en jep.coop.',
});

const JEP: EntidadFinanciera = {
  id: 'jep', nombre: 'JEP',
  productos: [jep('jep-nominal-1560', 0.156, 0.1677), jep('jep-nominal-2000', 0.2, 0.2194)],
};

const PICHINCHA: EntidadFinanciera = {
  id: 'pichincha', nombre: 'Banco Pichincha',
  productos: [{
    id: 'pichincha-por-cargar', nombre: 'Crédito (por cargar)', segmento: 'Por cargar', tipoTasa: 'sin cifra',
    tasaEfectivaAnual: SIN('pichincha.com, tarifario; por cargar'),
    ...nulos('pichincha.com, tarifario; por cargar'),
    fuente: 'pichincha.com, tarifario; por cargar', vigencia: VIGENCIA_TASAS,
    nota: 'Sin cifra confirmada. Escribe la tasa que te den para simular.',
  }],
};

const FUENTE_BIESS_Q = 'Prensa 2026 (Expreso, Vistazo): «desde 6,5 %», hasta 80 SBU (38.560 USD). Confirma en biess.fin.ec';
const FUENTE_BIESS_H = 'Prensa 2026 (Forbes Ecuador, Extra): «desde 2,99 %», hasta 100 % en viviendas de hasta 90.000 USD. Confirma en biess.fin.ec';
const BIESS: EntidadFinanciera = {
  id: 'biess', nombre: 'BIESS',
  productos: [
    {
      id: 'biess-quirografario', nombre: 'Quirografario', segmento: 'Afiliados IESS', tipoTasa: 'tasa de la entidad',
      tasaEfectivaAnual: { valor: 0.065, fuente: FUENTE_BIESS_Q, verificado: false },
      plazoMaxMeses: SIN(FUENTE_BIESS_Q), montoMin: SIN(FUENTE_BIESS_Q), montoMax: { valor: 38560, fuente: FUENTE_BIESS_Q, verificado: false },
      fuente: FUENTE_BIESS_Q, vigencia: 'dic 2026',
      nota: 'Sin garantía de bien. «Desde 6,5 %»: tu tasa exacta depende del plazo. Pide tener aportes y fondos disponibles.',
    },
    {
      id: 'biess-hipotecario', nombre: 'Hipotecario (vivienda)', segmento: 'Afiliados IESS', tipoTasa: 'tasa de la entidad',
      tasaEfectivaAnual: { valor: 0.0299, fuente: FUENTE_BIESS_H, verificado: false },
      plazoMaxMeses: SIN(FUENTE_BIESS_H), montoMin: SIN(FUENTE_BIESS_H), montoMax: SIN(FUENTE_BIESS_H),
      fuente: FUENTE_BIESS_H, vigencia: 'dic 2026',
      nota: 'Para comprar vivienda: edad + plazo no pasan de 75 años. «Desde 2,99 %»: puede variar por vivienda y plazo.',
    },
  ],
};

export const ENTIDADES: EntidadFinanciera[] = [PRODUBANCO, PICHINCHA, JEP, BIESS];
