import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { entornoDeRuta, useEntorno } from '../hooks/useEntorno';
import { usePerfilUsuarioCompleto, type Entorno } from '../hooks/usePerfilUsuario';
import { HERRAMIENTAS_MENU } from '../lib/herramientas';
import { AvisoEducativo } from './AvisoEducativo';
import { Icon, type NombreIcono } from './Icon';
import { Logo } from './Logo';
import { ToastProvider } from './Toasts';
import { useToast } from '../hooks/useToast';
import { useConteoAgenda } from '../hooks/useConteoAgenda';

const ENLACES: { to: string; etiqueta: string; icono: NombreIcono }[] = [
  { to: '/ruta', etiqueta: 'Ruta', icono: 'ruta' },
  { to: '/diagnostico', etiqueta: 'Mi negocio', icono: 'negocio' },
];
const ENLACES_FIN: typeof ENLACES = [
  { to: '/aprende', etiqueta: 'Aprende', icono: 'aprende' },
  { to: '/decide', etiqueta: 'Decide', icono: 'chispa' },
  { to: '/tributario', etiqueta: 'Tributario', icono: 'tributario' },
];

const clase = ({ isActive }: { isActive: boolean }) => (isActive ? 'activo' : '');

const ENTORNOS: { id: Entorno; texto: string; icono: NombreIcono }[] = [
  { id: 'dependencia', texto: 'Con sueldo', icono: 'sueldo' },
  { id: 'empresa', texto: 'Mi negocio', icono: 'negocio' },
];
const COLOR_BARRA: Record<Entorno, string> = { dependencia: '#003B87', empresa: '#7A3000' };

/** Selector «Con sueldo / Mi negocio»: cambia el entorno (y su color) en toda la app y se recuerda. */
function SelectorEntorno() {
  const { entorno, elegir } = useEntorno();
  const { pathname } = useLocation();
  const ir = useNavigate();
  const avisar = useToast();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const poner = (e: Entorno) => {
    if (e === entorno) return;
    elegir(e);
    // Si la pantalla es de un solo entorno, se pasa a la Ruta del nuevo para que el cambio se vea completo.
    const deRuta = entornoDeRuta(pathname);
    if (deRuta && deRuta !== e) ir('/ruta');
    avisar(e === 'empresa' ? 'Ahora ves Mi negocio.' : 'Ahora ves Con sueldo.', 'info');
  };
  const tecla = (ev: React.KeyboardEvent, i: number) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(ev.key)) return;
    ev.preventDefault();
    const j = (i + 1) % ENTORNOS.length;
    poner(ENTORNOS[j].id);
    refs.current[j]?.focus();
  };
  return (
    <div className="selector-entorno" role="radiogroup" aria-label="Qué quieres ver">
      {ENTORNOS.map((e, i) => (
        <button key={e.id} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={entorno === e.id} tabIndex={entorno === e.id ? 0 : -1} className={entorno === e.id ? 'activo' : ''} onClick={() => poner(e.id)} onKeyDown={(ev) => tecla(ev, i)}>
          <Icon nombre={e.icono} size={16} /><span>{e.texto}</span>
        </button>
      ))}
    </div>
  );
}

export function Layout() {
  return <ToastProvider><Estructura /></ToastProvider>;
}

function Estructura() {
  const { pathname } = useLocation();
  const { entorno } = useEntorno();
  const { perfil } = usePerfilUsuarioCompleto();
  const pendientes = useConteoAgenda(entorno);
  // Entorno y tamaño de letra viven en <html>: así colorean también el fondo del <body>.
  useLayoutEffect(() => {
    document.documentElement.dataset.entorno = entorno;
    document.documentElement.dataset.letra = perfil.tamanoLetra;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COLOR_BARRA[entorno]);
  }, [entorno, perfil.tamanoLetra]);

  // El menú queda abierto solo en la pantalla donde se abrió: al navegar se cierra sin efectos.
  const [abiertoEn, setAbiertoEn] = useState<string | null>(null);
  const menu = abiertoEn === pathname;
  const setMenu = (v: boolean) => setAbiertoEn(v ? pathname : null);
  const boton = useRef<HTMLButtonElement>(null);
  const enCalc = HERRAMIENTAS_MENU.some((c) => pathname === c.ruta);

  // Cierra el menú con Escape.
  useEffect(() => {
    if (!menu) return;
    const f = (e: KeyboardEvent) => { if (e.key === 'Escape') { setAbiertoEn(null); boton.current?.focus(); } };
    document.addEventListener('keydown', f);
    return () => document.removeEventListener('keydown', f);
  }, [menu]);

  return (
    <div className="app" data-entorno={entorno}>
      <a className="saltar" href="#contenido">Saltar al contenido</a>
      <header className="marca">
        <Link to="/ruta" className="marca-logo" aria-label="Cuadre, ir a la Ruta"><Logo claro /></Link>
        <SelectorEntorno />
        <Link to="/agenda" className="marca-perfil marca-campana" aria-label={pendientes > 0 ? `Agenda: ${pendientes} ${pendientes === 1 ? 'fecha pronto o urgente' : 'fechas pronto o urgentes'}` : 'Agenda de fechas'} aria-current={pathname === '/agenda' ? 'page' : undefined}>
          <Icon nombre="campana" size={22} />
          {pendientes > 0 && <span className="campana-n" aria-hidden="true">{pendientes > 9 ? '9+' : pendientes}</span>}
        </Link>
        <Link to="/perfil" className="marca-perfil" aria-label="Mi perfil y ajustes" aria-current={pathname === '/perfil' ? 'page' : undefined}><Icon nombre="persona" size={22} /></Link>
      </header>
      <main id="contenido" tabIndex={-1} data-pagina={pathname.split("/")[1] || "inicio"}>
        <Outlet />
      </main>
      <footer className="pie"><AvisoEducativo /></footer>
      {menu && <div className="velo" onClick={() => setMenu(false)} aria-hidden="true" />}
      {menu && (
        <div className="menu-calc" id="menu-calc" role="menu" aria-label="Calculadoras">
          {HERRAMIENTAS_MENU.map((c) => (
            <Link key={c.ruta} to={c.ruta} role="menuitem" aria-current={pathname === c.ruta ? 'page' : undefined} className={pathname === c.ruta ? 'activo' : ''}>
              <span className="menu-icono"><Icon nombre={c.icono} size={22} /></span>
              <span><strong>{c.nombre}</strong><br /><span className="ayuda">{c.descripcion}</span></span>
              {pathname === c.ruta && <span className="menu-aqui"><Icon nombre="check" size={14} strokeWidth={3} /> Aquí</span>}
            </Link>
          ))}
        </div>
      )}
      <nav className="nav" aria-label="Principal">
        {ENLACES.map((e) => (
          <NavLink key={e.to} to={e.to} className={clase}><Icon nombre={e.icono} /><span>{e.etiqueta}</span></NavLink>
        ))}
        <button ref={boton} type="button" className={`nav-boton${enCalc || menu ? ' activo' : ''}`} aria-current={enCalc ? 'page' : undefined} aria-haspopup="menu" aria-expanded={menu} aria-controls="menu-calc" onClick={() => setMenu(!menu)}>
          <Icon nombre="calculadoras" /><span>Calculadoras</span>
        </button>
        {ENLACES_FIN.map((e) => (
          <NavLink key={e.to} to={e.to} className={clase}><Icon nombre={e.icono} /><span>{e.etiqueta}</span></NavLink>
        ))}
      </nav>
    </div>
  );
}
