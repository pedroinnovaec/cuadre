import { useMemo, useState } from 'react';
import { proximasFechas } from '../core/agenda';
import type { Entorno } from './usePerfilUsuario';
import { usePerfilUsuarioCompleto } from './usePerfilUsuario';
import { useTranquilidad } from './useTranquilidad';

/** Cuántas fechas 'pronto' o 'urgente' siguen sin marcarse como hechas (insignia de la campana). */
export function useConteoAgenda(entorno: Entorno): number {
  const { perfil } = usePerfilUsuarioCompleto();
  const { estaCumplida } = useTranquilidad();
  const [hoy] = useState(() => new Date());
  return useMemo(() => {
    if (!perfil.configurado) return 0;
    return proximasFechas(hoy, {
      rutaTipo: entorno, novenoDigito: perfil.novenoDigito, regimen: perfil.regimen,
      inicioRimpeEmprendedor: perfil.inicioRimpeEmprendedor, fechaPatente: perfil.fechaPatente, recordatoriosPropios: perfil.recordatoriosPropios,
    }).filter((f) => f.urgencia !== 'ok' && !estaCumplida(f.id, f.fecha)).length;
  }, [hoy, entorno, perfil, estaCumplida]);
}
