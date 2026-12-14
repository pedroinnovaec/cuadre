import { NIVEL_ICONOS, type RutaId } from '../brand/nivelIconos';

/** Icono propio de cada nivel (SVG del rediseño). Decorativo: el número y el título siempre acompañan. */
export function NivelIcono({ ruta, nivel, size = 24 }: { ruta: RutaId; nivel: number; size?: number }) {
  const d = NIVEL_ICONOS[ruta][nivel];
  if (!d) return null;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: d.interior }} />
  );
}

/** Insignia con el número del nivel: círculo en dependencia, hexágono en empresa. */
export function InsigniaNivel({ ruta, numero, hecho, tam = 40 }: { ruta: RutaId; numero: number; hecho?: boolean; tam?: number }) {
  return (
    <span className={`insignia insignia-${ruta === 'dependencia' ? 'circulo' : 'hexagono'}`} style={{ width: tam, height: tam }} aria-hidden="true">
      {hecho ? (
        <svg viewBox="0 0 24 24" width={tam * 0.55} height={tam * 0.55} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
      ) : numero}
    </span>
  );
}
