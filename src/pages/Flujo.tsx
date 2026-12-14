import { useState } from 'react';
import { flujoCaja } from '../core';
import { CampoNumero } from '../components/CampoNumero';
import { Cuadri } from '../components/Cuadri';
import { GraficoFlujo } from '../components/Graficos';
import { LineaProyeccion } from '../components/LineaProyeccion';
import { consejoColchon } from '../lib/cuadri';
import { mesSinEfectivo, proyectarSaldo } from '../lib/proyeccion';
import { Metrica } from '../components/Metrica';
import { Pagina } from '../components/Pagina';
import { Significado } from '../components/Significado';
import { usePerfil } from '../hooks/usePerfil';
import { fmtDias, fmtMoneda } from '../lib/format';

export default function Flujo() {
  const [p] = usePerfil();
  const [inicial, setInicial] = useState(p.efectivoDisponible);
  const [ingresos, setIngresos] = useState(p.ventasMensuales);
  const [egresos, setEgresos] = useState(p.costoVentasMensual + p.costosFijosMensuales);
  const [meses, setMeses] = useState(6);
  const [crec, setCrec] = useState(0);
  const m = Math.min(24, Math.max(1, Math.round(meses)));
  const r = flujoCaja({ efectivoInicial: inicial, ingresosMensuales: ingresos, egresosMensuales: egresos, meses: m, crecimientoIngresos: crec / 100 });
  const anual = proyectarSaldo(inicial, r.flujoNetoMensual, 12);
  const sinEfectivo = mesSinEfectivo(anual);
  return (
    <Pagina titulo="Flujo de caja" intro="Proyecta cuánto efectivo tendrás mes a mes.">
      <section className="card" aria-label="Datos">
        <CampoNumero etiqueta="Efectivo disponible hoy" valor={inicial} onCambio={setInicial} ejemplo="Ej: 800" />
        <CampoNumero etiqueta="Ingresos cobrados al mes" valor={ingresos} onCambio={setIngresos} ayuda="Solo lo que realmente cobras, no lo fiado." ejemplo="Ej: 3000" />
        <CampoNumero etiqueta="Egresos al mes" valor={egresos} onCambio={setEgresos} ayuda="Compras, arriendo, sueldos, servicios, impuestos." ejemplo="Ej: 2700" />
        <CampoNumero etiqueta="Meses a proyectar" valor={meses} onCambio={setMeses} prefijo="" sufijo="meses" paso="1" min={1} ejemplo="Ej: 6" />
        <CampoNumero etiqueta="Crecimiento mensual de ingresos" valor={crec} onCambio={setCrec} prefijo="" sufijo="%" ayuda="Pon 0 si no esperas cambios." ejemplo="Ej: 3" />
      </section>
      <section aria-live="polite">
        <h2>Resultado</h2>
        <div className="rejilla">
          <Metrica etiqueta="Flujo neto mensual" valor={fmtMoneda(r.flujoNetoMensual)} destacada />
          <Metrica etiqueta="Días de supervivencia" valor={fmtDias(r.diasSupervivencia)} />
          <Metrica etiqueta="Saldo final" valor={fmtMoneda(r.proyeccion[r.proyeccion.length - 1]?.saldo)} />
        </div>
        <GraficoFlujo datos={r.proyeccion} />
        <h3>Si sigues así</h3>
        <LineaProyeccion
          resumen={sinEfectivo === null ? `Con ${fmtMoneda(r.flujoNetoMensual)} al mes, en 12 meses tendrías ${fmtMoneda(anual[12], true)}.` : `Con ${fmtMoneda(r.flujoNetoMensual)} al mes, te quedas sin efectivo en el mes ${sinEfectivo}.`}
          series={[{ id: 'saldo', nombre: 'Tu efectivo, mes a mes', valores: anual }]}
        />
        {sinEfectivo !== null && <p className="alerta estado-peligro" role="status"><strong>▼ Sin efectivo en el mes {sinEfectivo}.</strong></p>}
        <Cuadri frase={consejoColchon(r.diasSupervivencia)} />
        <table className="tabla">
          <caption>Saldo proyectado por mes</caption>
          <thead><tr><th scope="col">Mes</th><th scope="col">Ingresos</th><th scope="col">Egresos</th><th scope="col">Saldo</th></tr></thead>
          <tbody>
            {r.proyeccion.map((f) => (
              <tr key={f.mes} className={f.saldo < 0 ? 'neg' : ''}>
                <th scope="row">{f.mes}</th><td>{fmtMoneda(f.ingresos)}</td><td>{fmtMoneda(f.egresos)}</td><td>{f.saldo < 0 ? '▼ ' : ''}{fmtMoneda(f.saldo)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <Significado alerta={r.alerta}>
          {r.flujoNetoMensual >= 0
            ? `Cada mes entra ${fmtMoneda(r.flujoNetoMensual)} más de lo que sale, así que tu efectivo crece. `
            : `Cada mes sale ${fmtMoneda(-r.flujoNetoMensual)} más de lo que entra, así que tu efectivo se va agotando. `}
          {r.diasSupervivencia !== null && `Si dejaras de vender, tu efectivo alcanza para ${fmtDias(r.diasSupervivencia)}.`}
        </Significado>
      </section>
    </Pagina>
  );
}
