import { useCallback, useMemo } from 'react';
import type { RegimenEmpresa } from '../core';
import type { Recordatorio } from '../core/agenda';
import { esObjeto, type Sanear } from '../lib/storage';
import { useLocalStorage } from './useLocalStorage';

export type Entorno = 'dependencia' | 'empresa';
export type TamanoLetra = 'pequena' | 'normal' | 'grande';
export const TAMANOS_LETRA: Record<TamanoLetra, { px: number; nombre: string }> = {
  pequena: { px: 13, nombre: 'Pequeña' },
  normal: { px: 14, nombre: 'Normal' },
  grande: { px: 16, nombre: 'Grande' },
};
export const REGIMENES: RegimenEmpresa[] = ['RIMPE Negocio Popular', 'RIMPE Emprendedor', 'Régimen general'];

/** Lo que el usuario cuenta de sí mismo. Se guarda en 'cuadre.perfilUsuario'. */
export interface PerfilUsuario {
  nombre: string;
  /** Noveno dígito de la cédula o del RUC (0 a 9). */
  novenoDigito: number;
  entorno: Entorno;
  regimen?: RegimenEmpresa;
  /** ISO AAAA-MM-DD. */
  inicioRimpeEmprendedor?: string;
  /** La fija el usuario: cada municipio define la suya. ISO AAAA-MM-DD. */
  fechaPatente?: string;
  recordatoriosPropios: Recordatorio[];
  tamanoLetra: TamanoLetra;
  /** true cuando el usuario guardó su perfil en /perfil (Agenda lo usa para el estado vacío). */
  configurado?: boolean;
}

/** Subconjunto que usan Agenda y Crédito. */
export type DatosPerfilAgenda = Pick<
  PerfilUsuario,
  'novenoDigito' | 'regimen' | 'inicioRimpeEmprendedor' | 'fechaPatente' | 'recordatoriosPropios'
>;

export const PERFIL_USUARIO_VACIO: PerfilUsuario = {
  nombre: '', novenoDigito: 1, entorno: 'dependencia', recordatoriosPropios: [], tamanoLetra: 'normal',
};
export const CLAVE_PERFIL_USUARIO = 'cuadre.perfilUsuario';

const esFechaIso = (x: unknown): x is string => {
  if (typeof x !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(x)) return false;
  const d = new Date(`${x}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === x;
};

export const sanearPerfilUsuario: Sanear<PerfilUsuario> = (x) => {
  if (!esObjeto(x)) return null;
  const nd = typeof x.novenoDigito === 'number' && Number.isInteger(x.novenoDigito) && x.novenoDigito >= 0 && x.novenoDigito <= 9 ? x.novenoDigito : 1;
  const recs: Recordatorio[] = [];
  if (Array.isArray(x.recordatoriosPropios)) {
    for (const r of x.recordatoriosPropios.slice(0, 50)) {
      if (!esObjeto(r) || typeof r.titulo !== 'string' || !esFechaIso(r.fecha)) continue;
      const tipo = r.tipo === 'patente' || r.tipo === 'documento' || r.tipo === 'personalizada' ? r.tipo : undefined;
      recs.push({ titulo: r.titulo.slice(0, 80), fecha: r.fecha, ...(tipo ? { tipo } : {}) });
    }
  }
  const p: PerfilUsuario = {
    nombre: typeof x.nombre === 'string' ? x.nombre.slice(0, 40) : '',
    novenoDigito: nd,
    entorno: x.entorno === 'empresa' ? 'empresa' : 'dependencia',
    recordatoriosPropios: recs,
    tamanoLetra: x.tamanoLetra === 'pequena' || x.tamanoLetra === 'grande' ? x.tamanoLetra : 'normal',
  };
  if (x.configurado === true) p.configurado = true;
  if (typeof x.regimen === 'string' && (REGIMENES as string[]).includes(x.regimen)) p.regimen = x.regimen as RegimenEmpresa;
  if (esFechaIso(x.inicioRimpeEmprendedor)) p.inicioRimpeEmprendedor = x.inicioRimpeEmprendedor;
  if (esFechaIso(x.fechaPatente)) p.fechaPatente = x.fechaPatente;
  return p;
};

/** Perfil completo con setter (para la pantalla /perfil, Layout y estilos). */
export function usePerfilUsuarioCompleto() {
  const [perfil, setPerfil, borrar] = useLocalStorage<PerfilUsuario>(CLAVE_PERFIL_USUARIO, PERFIL_USUARIO_VACIO, sanearPerfilUsuario);
  const cambiar = useCallback((c: Partial<PerfilUsuario>) => setPerfil((p) => ({ ...p, ...c })), [setPerfil]);
  return { perfil, setPerfil, cambiar, borrar };
}

/**
 * Para Agenda y Crédito: {novenoDigito, regimen, inicioRimpeEmprendedor, fechaPatente, recordatoriosPropios}
 * (más el perfil completo y `cambiar` por si necesitan guardar un recordatorio).
 * Tiene la misma forma que PerfilAgenda salvo `rutaTipo` (usa `perfil.entorno`).
 */
export function usePerfilUsuario(): DatosPerfilAgenda & { perfil: PerfilUsuario; cambiar: (c: Partial<PerfilUsuario>) => void } {
  const { perfil, cambiar } = usePerfilUsuarioCompleto();
  return useMemo(() => ({
    novenoDigito: perfil.novenoDigito,
    regimen: perfil.regimen,
    inicioRimpeEmprendedor: perfil.inicioRimpeEmprendedor,
    fechaPatente: perfil.fechaPatente,
    recordatoriosPropios: perfil.recordatoriosPropios,
    perfil,
    cambiar,
  }), [perfil, cambiar]);
}
