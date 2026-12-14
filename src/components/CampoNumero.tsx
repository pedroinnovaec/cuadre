import { useId, useState } from 'react';

interface Props {
  etiqueta: string;
  valor: number;
  onCambio: (n: number) => void;
  ayuda?: string;
  ejemplo?: string;
  prefijo?: string;
  sufijo?: string;
  paso?: string;
  min?: number;
}

/** Campo numérico con etiqueta, ejemplo y ayuda; mantiene el texto mientras se escribe. */
export function CampoNumero({ etiqueta, valor, onCambio, ayuda, ejemplo, prefijo = '$', sufijo, paso = 'any', min = 0 }: Props) {
  const id = useId();
  const [texto, setTexto] = useState(valor ? String(valor) : '');
  const [previo, setPrevio] = useState(valor);
  if (valor !== previo) {
    setPrevio(valor);
    if (Number(texto) !== valor) setTexto(valor ? String(valor) : '');
  }
  const desc = [ayuda ? `${id}-a` : '', ejemplo ? `${id}-e` : ''].filter(Boolean).join(' ') || undefined;
  return (
    <div className="campo">
      <label htmlFor={id}>{etiqueta}</label>
      <div className="campo-input">
        {prefijo && <span className="afijo" aria-hidden="true">{prefijo}</span>}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          step={paso}
          min={min}
          value={texto}
          placeholder={ejemplo?.replace(/^Ej\.?:?\s*/, '')}
          aria-describedby={desc}
          onChange={(e) => {
            setTexto(e.target.value);
            const n = e.target.value === '' ? 0 : Number(e.target.value);
            const v = Number.isFinite(n) ? n : 0;
            setPrevio(v);
            onCambio(v);
          }}
        />
        {sufijo && <span className="afijo" aria-hidden="true">{sufijo}</span>}
      </div>
      {ayuda && <p className="ayuda" id={`${id}-a`}>{ayuda}</p>}
      {ejemplo && <p className="ejemplo" id={`${id}-e`}>{ejemplo}</p>}
    </div>
  );
}
