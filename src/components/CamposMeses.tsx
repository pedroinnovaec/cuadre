import { MESES, MESES_LARGO } from '../lib/meses';

/** 12 mini-campos, uno por mes, de 44 px o más de alto. */
export function CamposMeses({ leyenda, aria, meses, onCambio }: { leyenda: string; aria: string; meses: number[]; onCambio: (m: number[]) => void }) {
  return (
    <fieldset className="meses-campos">
      <legend>{leyenda}</legend>
      <div className="meses-rejilla">
        {MESES.map((m, i) => (
          <label key={m} className="mes-campo">
            <span>{m}</span>
            <input type="number" inputMode="decimal" min={0} step="any" aria-label={`${aria} de ${MESES_LARGO[i]}, en dólares`} value={meses[i] || ''} placeholder="0" onChange={(e) => onCambio(meses.map((v, k) => (k === i ? Math.max(0, Number(e.target.value) || 0) : v)))} />
          </label>
        ))}
      </div>
      <button type="button" className="btn enlace" disabled={!(meses[0] > 0)} onClick={() => onCambio(Array(12).fill(meses[0]))}>Repetir enero en todos los meses</button>
    </fieldset>
  );
}
