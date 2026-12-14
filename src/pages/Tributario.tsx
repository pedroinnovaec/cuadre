import { useState } from 'react';
import { diaVencimiento, ivaPorPagar, PARAMETROS_POR_DEFECTO, type ParametrosTributarios } from '../core';
import { CHECKLIST } from '../content/checklist';
import { CampoNumero } from '../components/CampoNumero';
import { Metrica } from '../components/Metrica';
import { Pagina } from '../components/Pagina';
import { Significado } from '../components/Significado';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { mapaBooleano } from '../lib/storage';
import { fmtMoneda, fmtPorcentaje } from '../lib/format';

const REGIMENES: Record<ParametrosTributarios['regimen'], string> = {
  rimpe_negocio_popular: 'RIMPE - Negocio popular',
  rimpe_emprendedor: 'RIMPE - Emprendedor',
  general: 'Régimen general',
};

export default function Tributario() {
  const [params, setParams] = useLocalStorage<ParametrosTributarios>('mf.tributario.params', PARAMETROS_POR_DEFECTO);
  const [marcados, setMarcados] = useLocalStorage<Record<string, boolean>>('mf.tributario.checklist', {}, mapaBooleano);
  const [ventas, setVentas] = useState(0);
  const [compras, setCompras] = useState(0);
  const iva = ivaPorPagar(ventas, compras, params.tasaIva);
  const hechos = CHECKLIST.filter((c) => marcados[c.id]).length;
  const dia = diaVencimiento(params.novenoDigitoRuc);
  return (
    <Pagina titulo="Obligaciones tributarias" intro="Una guía para ordenarte. Confirma siempre con el SRI o tu contador.">
      <div className="dos-col"><div className="col-a">
      <section className="card" aria-labelledby="par-t">
        <h2 id="par-t">Tus parámetros</h2>
        <p className="ayuda">Son valores de referencia. Cámbialos si la norma cambia o tu caso es distinto.</p>
        <CampoNumero etiqueta="Tasa de IVA" valor={Math.round(params.tasaIva * 10000) / 100} onCambio={(n) => setParams({ ...params, tasaIva: n / 100 })} prefijo="" sufijo="%" ejemplo="Ej: 15" />
        <CampoNumero etiqueta="Retención en la fuente (ejemplo)" valor={Math.round(params.retencionFuentePct * 10000) / 100} onCambio={(n) => setParams({ ...params, retencionFuentePct: n / 100 })} prefijo="" sufijo="%" ayuda="Varía según el concepto." ejemplo="Ej: 1" />
        <div className="campo">
          <label htmlFor="regimen">Régimen</label>
          <select id="regimen" value={params.regimen} onChange={(e) => setParams({ ...params, regimen: e.target.value as ParametrosTributarios['regimen'] })}>
            {Object.entries(REGIMENES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
        <div className="campo">
          <label htmlFor="mes">Mes de cierre del año fiscal</label>
          <select id="mes" value={params.mesCierre} onChange={(e) => setParams({ ...params, mesCierre: Number(e.target.value) })}>
            {Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 1}>{new Intl.DateTimeFormat('es-EC', { month: 'long' }).format(new Date(2024, i, 1))}</option>)}
          </select>
        </div>
        <div className="campo">
          <label htmlFor="ruc">Noveno dígito de tu RUC</label>
          <select id="ruc" value={params.novenoDigitoRuc} onChange={(e) => setParams({ ...params, novenoDigitoRuc: Number(e.target.value) })}>
            {Array.from({ length: 10 }, (_, i) => <option key={i} value={i}>{i}</option>)}
          </select>
          <p className="ayuda">Define el día de tu declaración mensual.</p>
        </div>
        <button type="button" className="btn enlace" onClick={() => setParams(PARAMETROS_POR_DEFECTO)}>Restablecer valores</button>
      </section>
      <Significado>
        {`Con el noveno dígito ${params.novenoDigitoRuc}, tu declaración mensual vencería alrededor del día ${dia} del mes siguiente. Verifícalo en el calendario oficial del SRI.`}
      </Significado>

      <section className="card" aria-labelledby="iva-t">
        <h2 id="iva-t">IVA por pagar (simple)</h2>
        <CampoNumero etiqueta="Ventas del mes (sin IVA)" valor={ventas} onCambio={setVentas} ejemplo="Ej: 3000" />
        <CampoNumero etiqueta="Compras del mes (sin IVA)" valor={compras} onCambio={setCompras} ayuda="Compras con factura que dan derecho a crédito." ejemplo="Ej: 2000" />
        {(ventas > 0 || compras > 0) && (
          <div aria-live="polite">
            <div className="rejilla">
              <Metrica etiqueta="IVA cobrado" valor={fmtMoneda(iva.cobrado)} />
              <Metrica etiqueta="IVA pagado en compras" valor={fmtMoneda(iva.pagado)} />
              <Metrica etiqueta={iva.saldo >= 0 ? 'IVA a pagar' : 'Crédito a favor'} valor={fmtMoneda(Math.abs(iva.saldo))} destacada />
            </div>
            <Significado>
              {iva.saldo >= 0
                ? `De cada venta cobras IVA (${fmtPorcentaje(params.tasaIva)}) que no es tuyo. Restando el IVA de tus compras, apartaría ${fmtMoneda(iva.saldo)} para el SRI. `
                : `Tus compras tuvieron más IVA que tus ventas: tendrías ${fmtMoneda(-iva.saldo)} de crédito. `}
              Es una simulación simple; casos reales tienen más reglas.
            </Significado>
          </div>
        )}
      </section>

      </div><div className="col-b">
      <section aria-labelledby="chk-t">
        <h2 id="chk-t">Checklist ({hechos}/{CHECKLIST.length})</h2>
        <ul className="checklist">
          {CHECKLIST.map((c) => (
            <li key={c.id} className={`card${marcados[c.id] ? ' hecho' : ''}`}>
              <label className="check">
                <input type="checkbox" checked={!!marcados[c.id]} onChange={(e) => setMarcados({ ...marcados, [c.id]: e.target.checked })} />
                <span><strong>{c.titulo}</strong> <span className="chip">{c.frecuencia}</span></span>
              </label>
              <p>{c.explicacion}</p>
              <p className="ayuda"><strong>Verifica:</strong> {c.verificar}</p>
            </li>
          ))}
        </ul>
      </section>
      </div></div>
    </Pagina>
  );
}
