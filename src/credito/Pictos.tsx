/** Pictogramas propios de Crédito: insignias con iniciales (sin logos de marca) y la cara de Cuadri. */
const INICIALES: Record<string, string> = { produbanco: 'PB', pichincha: 'BP', jep: 'JEP', biess: 'BIESS' };
/** Forma distinta por entidad (el color nunca es lo único que distingue). */
const FORMA: Record<string, string> = {
  produbanco: 'M4 4h40v40H4z', // cuadrado
  pichincha: 'M24 3a21 21 0 1 0 0 42 21 21 0 0 0 0-42Z', // círculo
  biess: 'M24 3l21 21-21 21L3 24 24 3Z', // rombo
  jep: 'M24 2l19 11v22L24 46 5 35V13L24 2Z', // hexágono
};

export function InsigniaEntidad({ id, size = 48 }: { id: string; size?: number }) {
  const ini = INICIALES[id] ?? id.slice(0, 2).toUpperCase();
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" focusable="false">
      <path d={FORMA[id] ?? FORMA.produbanco} fill="var(--marino)" stroke="var(--naranja)" strokeWidth="3" strokeLinejoin="round" />
      <text x="24" y="30" textAnchor="middle" fontSize={ini.length > 2 ? 15 : 18} fontWeight="700" fill="#fff" fontFamily="inherit">{ini}</text>
    </svg>
  );
}

export function CaraCuadri({ size = 44 }: { size?: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" focusable="false">
      <rect x="6" y="10" width="36" height="32" rx="10" fill="var(--marino)" />
      <path d="M24 10V4" stroke="var(--marino)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="24" cy="4" r="3" fill="var(--naranja)" />
      <circle cx="17" cy="24" r="4" fill="#fff" /><circle cx="31" cy="24" r="4" fill="#fff" />
      <circle cx="17.5" cy="24.5" r="2" fill="var(--tinta)" /><circle cx="31.5" cy="24.5" r="2" fill="var(--tinta)" />
      <path d="M18 33q6 4 12 0" stroke="var(--naranja)" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}
