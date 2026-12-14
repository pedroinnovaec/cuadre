import { useId, useState } from 'react';
import { clamp } from './creditoVista';

interface Props { etiqueta: string; valor: number; min: number; max: number; paso: number; onCambio: (n: number) => void; prefijo?: string; sufijo?: string; nota?: string }

/** Deslizador + campo numérico sincronizados. El campo acepta valores fuera del rango del deslizador. */
export function Deslizador({ etiqueta, valor, min, max, paso, onCambio, prefijo, sufijo, nota }: Props) {
  const id = useId();
  const [texto, setTexto] = useState<string | null>(null);
  return (
    <div className="cr-desl">
      <label htmlFor={`${id}-n`}>{etiqueta}</label>
      <div className="campo-input">
        {prefijo && <span className="afijo" aria-hidden="true">{prefijo}</span>}
        <input id={`${id}-n`} type="number" inputMode="numeric" min={0} step={paso} value={texto ?? String(valor)}
          onFocus={() => setTexto(String(valor))}
          onChange={(e) => { setTexto(e.target.value); const n = Number(e.target.value); if (Number.isFinite(n) && n > 0) onCambio(n); }}
          onBlur={() => setTexto(null)} />
        {sufijo && <span className="afijo" aria-hidden="true">{sufijo}</span>}
      </div>
      <input type="range" aria-label={`${etiqueta}, deslizador`} min={min} max={max} step={paso} value={clamp(valor, min, max)} onChange={(e) => { setTexto(null); onCambio(Number(e.target.value)); }} />
      {nota && <p className="ayuda">{nota}</p>}
    </div>
  );
}
