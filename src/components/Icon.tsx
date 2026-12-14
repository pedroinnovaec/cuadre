import type { SVGProps } from 'react';

const RUTAS = {
  ruta: 'M6 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm12 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM8 6h6a3 3 0 0 1 0 6h-4a3 3 0 0 0 0 6h6',
  negocio: 'M4 10h16M5 10V20h14V10M3 10l2-5h14l2 5M10 20v-5h4v5',
  calculadoras: 'M7 3h10a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm1 4h8M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01',
  aprende: 'M3 8l9-4 9 4-9 4-9-4Zm4 3v5c0 1.5 2.2 3 5 3s5-1.5 5-3v-5',
  tributario: 'M7 3h10v18l-2.5-1.5L12 21l-2.5-1.5L7 21V3Zm3 5h4M10 12h4',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  alerta: 'M12 8v5m0 3.5h.01M10.3 4.2 2.6 18a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0Z',
  peligro: 'M7 7l10 10M17 7L7 17',
  candado: 'M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6v-9Z',
  curso: 'M8 5.5v13l11-6.5-11-6.5Z',
  flecha: 'M9 5l7 7-7 7',
  atras: 'M15 5l-7 7 7 7',
  precio: 'M3 12l9-9h8v8l-9 9-8-8Zm13-5h.01',
  equilibrio: 'M12 4v16M5 20h14M5 8h14M5 8l-2 6a3 3 0 0 0 4 0L5 8Zm14 0-2 6a3 3 0 0 0 4 0l-2-6Z',
  flujo: 'M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11Z',
  roi: 'M3 17l6-6 4 4 8-9M15 6h6v6',
  compras: 'M3 8l9-5 9 5v8l-9 5-9-5V8Zm9 5v8M3 8l9 5 9-5',
  bandera: 'M5 21V4m0 0h11l-2 4 2 4H5',
  info: 'M12 11v6m0-9.5h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z',
  libro: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4Zm0 13a3 3 0 0 1 3-3h11',
  reloj: 'M12 7v5l3 2m-3-11a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z',
  circulo: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z',
  calendario: 'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 5h16M8 3v4m8-4v4m-8 8h3',
  sueldo: 'M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h11M16 14h.01',
  familia: 'M8 7a2.5 2.5 0 1 0 0-.01M17 9a2 2 0 1 0 0-.01M3 20v-3a5 5 0 0 1 10 0v3m2 0v-2.5a3.5 3.5 0 0 1 6 0V20',
  abajo: 'M5 9l7 7 7-7',
  mas: 'M12 5v14M5 12h14',
  persona: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7.5 9a7.5 7.5 0 0 1 15 0',
  hoja: 'M5 19c0-8 5-13 14-14 0 9-5 14-13 14M5 19c2-4 5-7 9-9',
  chispa: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Zm6 11l.8 2.2L21 17l-2.2.8L18 20l-.8-2.2L15 17l2.2-.8L18 14Z',
  ajustes: 'M4 7h9m4 0h3M4 17h3m4 0h9M15 4v6m-6 4v6',
  comision: 'M4 20V10m6 10V4m6 16v-7m4 7H3',
  maletin: 'M4 8h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Zm5 0V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18',
  ojo: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  campana: 'M6 17V11a6 6 0 0 1 12 0v6l1.5 2h-15L6 17Zm4 4h4',
  estrella: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z',
} as const;

export type NombreIcono = keyof typeof RUTAS;

export function Icon({ nombre, size = 22, ...rest }: { nombre: NombreIcono; size?: number } & Omit<SVGProps<SVGSVGElement>, 'name'>) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...rest}>
      <path d={RUTAS[nombre]} />
    </svg>
  );
}
