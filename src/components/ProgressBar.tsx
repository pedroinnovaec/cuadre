interface Props {
  valor: number;
  max: number;
  etiqueta: string;
  texto?: string;
  /** Barra compacta que toma los colores del nivel (variables --n-*). */
  nivel?: boolean;
}

export function ProgressBar({ valor, max, etiqueta, texto, nivel }: Props) {
  const pct = max <= 0 ? 0 : Math.min(100, Math.round((valor / max) * 100));
  return (
    <div className={`progreso${nivel ? ' progreso-nivel' : ''}`}>
      <div className="progreso-cab">
        <span>{etiqueta}</span>
        <strong>{texto ?? `${pct} %`}</strong>
      </div>
      <div className="progreso-pista" role="progressbar" aria-label={etiqueta} aria-valuemin={0} aria-valuemax={max} aria-valuenow={valor} aria-valuetext={texto ?? `${pct} %`}>
        <div className="progreso-relleno" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
