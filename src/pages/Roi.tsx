import { useState } from 'react';
import { roi } from '../core';
import { CampoNumero } from '../components/CampoNumero';
import { Metrica } from '../components/Metrica';
import { EstadoVacio } from '../components/EstadoVacio';
import { Pagina } from '../components/Pagina';
import { Significado } from '../components/Significado';
import { fmtMoneda, fmtNumero, fmtPorcentaje } from '../lib/format';

export default function Roi() {
  const [inversion, setInversion] = useState(0);
  const [retorno, setRetorno] = useState(0);
  const [meses, setMeses] = useState(12);
  const r = roi({ inversion, retornoTotal: retorno, mesesPeriodo: meses > 0 ? meses : undefined });
  return (
    <Pagina titulo="¿Vale la pena invertir?" intro="Compara lo que pondrás con lo que esperas recuperar (ROI: retorno de la inversión).">
      <section className="card" aria-label="Datos">
        <CampoNumero etiqueta="Inversión" valor={inversion} onCambio={setInversion} ayuda="Una máquina, publicidad, remodelación, etc." ejemplo="Ej: 1500" />
        <CampoNumero etiqueta="Retorno total esperado" valor={retorno} onCambio={setRetorno} ayuda="Ingreso adicional que atribuyes a esta inversión en el periodo." ejemplo="Ej: 2400" />
        <CampoNumero etiqueta="Periodo" valor={meses} onCambio={setMeses} prefijo="" sufijo="meses" paso="1" ejemplo="Ej: 12" />
      </section>
      {inversion > 0 && (
        <section aria-live="polite">
          <h2>Resultado</h2>
          <div className="rejilla">
            <Metrica etiqueta="Ganancia neta" valor={fmtMoneda(r.gananciaNeta)} />
            <Metrica etiqueta="ROI" valor={fmtPorcentaje(r.roi)} destacada />
            <Metrica etiqueta="Meses para recuperar" valor={r.mesesRecuperacion === null ? '—' : `${fmtNumero(r.mesesRecuperacion)} meses`} />
          </div>
          <Significado alerta={r.alerta}>
            {r.gananciaNeta >= 0
              ? `Por cada dólar que inviertes recuperas ${fmtMoneda(1 + (r.roi ?? 0))}, o sea ganas ${fmtMoneda(r.roi ?? 0)}. `
              : `Por cada dólar que inviertes recuperas solo ${fmtMoneda(1 + (r.roi ?? 0))}. `}
            {r.mesesRecuperacion !== null && `Al ritmo estimado, recuperas lo invertido en unos ${fmtNumero(r.mesesRecuperacion)} meses.`}
          </Significado>
        </section>
      )}
      {inversion <= 0 && <EstadoVacio titulo="Aquí verás tu retorno">Escribe cuánto vas a invertir y cuánto esperas ganar al mes por esa inversión.</EstadoVacio>}
    </Pagina>
  );
}
