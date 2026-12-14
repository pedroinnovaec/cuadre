/** Logo de Cuadre: icono (cuadrado marino con check naranja) y, opcionalmente, el wordmark. */
export function LogoIcono({ size = 36, claro = false }: { size?: number; claro?: boolean }) {
  return (
    <svg viewBox="0 0 512 512" width={size} height={size} aria-hidden="true" focusable="false">
      <rect x={claro ? 10 : 0} y={claro ? 10 : 0} width={claro ? 492 : 512} height={claro ? 492 : 512} rx="112" fill={claro ? 'var(--marino-oscuro)' : 'var(--marino)'} stroke={claro ? '#FFFFFF' : 'none'} strokeWidth={claro ? 20 : 0} />
      <path d="M330 150H150V362H362V280" fill="none" stroke="#FFFFFF" strokeWidth="38" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M204 258L254 308L392 158" fill="none" stroke="var(--naranja)" strokeWidth="42" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ size = 36, claro = false }: { size?: number; claro?: boolean }) {
  return (
    <span className={`logo${claro ? ' logo-claro' : ''}`} aria-label="Cuadre">
      <LogoIcono size={size} claro={claro} />
      <span className="logo-texto" aria-hidden="true">Cuadre</span>
    </span>
  );
}
