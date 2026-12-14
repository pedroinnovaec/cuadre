import { useLocation } from 'react-router-dom';
import { buscarNivel, esRutaId } from '../ruta/rutas';
import { usePerfilUsuarioCompleto, type Entorno } from './usePerfilUsuario';

/** Entorno que implica una ruta; null si la pantalla es de los dos (Ruta, Agenda, Crédito, Aprende, Perfil...). */
export function entornoDeRuta(pathname: string): Entorno | null {
  const p = pathname.split('/').filter(Boolean);
  switch (p[0]) {
    case 'sueldo': return 'dependencia';
    case 'diagnostico': case 'precio': case 'equilibrio': case 'flujo': case 'roi': case 'compras': return 'empresa';
    case 'ruta': {
      if (p.length >= 3 && esRutaId(p[1])) return p[1];
      if (p.length === 2) return buscarNivel(p[1])?.ruta ?? null;
      return null;
    }
    default: return null;
  }
}

/**
 * Entorno que se ve: el de la ruta activa si la pantalla es de uno solo; si no, el recordado
 * (selector «Con sueldo / Mi negocio» de la cabecera, guardado en el perfil).
 */
export function useEntorno() {
  const { pathname } = useLocation();
  const { perfil, cambiar } = usePerfilUsuarioCompleto();
  const deRuta = entornoDeRuta(pathname);
  return { entorno: deRuta ?? perfil.entorno, deRuta, guardado: perfil.entorno, elegir: (e: Entorno) => cambiar({ entorno: e }) };
}
