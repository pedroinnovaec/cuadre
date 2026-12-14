import { useState } from 'react';
import { puntoEquilibrio } from '../core';
import { CampoNumero } from '../components/CampoNumero';
import { GraficoEquilibrio } from '../components/Graficos';
import { Metrica } from '../components/Metrica';
import { EstadoVacio } from '../components/EstadoVacio';
import { Pagina } from '../components/Pagina';
import { Significado } from '../components/Significado';
import { usePerfil } from '../hooks/usePerfil';
import { fmtMoneda, fmtNumero, fmtPorcentaje } from '../lib/format';

export default function Equilibrio() {
  const [p] = usePerfil();
  const [fijos, setFijos] = useState(p.costosFijosMensuales);
  const [precio, setPrecio] = useState(p.precioPromedio);
  const [cv, setCv] = useState(p.costoVariableUnitario);
  const [ventas, setVentas] = useState(p.precioPromedio > 0 ? Math.round(p.ventasMensuales / p.precioPromedio) : 0);
  const r = puntoEquilibrio({ costosFijosMensuales: fijos, precio, costoVariableUnitario: cv, ventasEstimadasUnidades: ventas > 0 ? ventas : undefined });
  return (
    <Pagina titulo="Punto de equilibrio" intro="¿Cuánto debes vender al mes para no perder dinero?">
      <section className="card" aria-label="Datos">
        <CampoNumero etiqueta="Costos fijos mensuales" valor={fijos} onCambio={setFijos} ayuda="Arriendo, sueldos, servicios." ejemplo="Ej: 600" />
        <CampoNumero etiqueta="Precio de venta por unidad" valor={precio} onCambio={setPrecio} ejemplo="Ej: 2.50" />
        <CampoNumero etiqueta="Costo variable por unidad" valor={cv} onCambio={setCv} ayuda="Lo que cuesta producir o comprar cada unidad." ejemplo="Ej: 1.75" />
        <CampoNumero etiqueta="Unidades que vendes al mes (opcional)" valor={ventas} onCambio={setVentas} prefijo="" sufijo="unid." ayuda="Déjalo en 0 si aún no sabes." ejemplo="Ej: 1200" />
      </section>
      {precio > 0 && (
        <section aria-live="polite">
          <h2>Resultado</h2>
          <div className="rejilla">
            <Metrica etiqueta="Ganancia por unidad (contribución)" valor={fmtMoneda(r.contribucionUnitaria)} />
            <Metrica etiqueta="Unidades de equilibrio" valor={r.unidadesEquilibrio === null ? '—' : fmtNumero(r.unidadesEquilibrio)} destacada />
            <Metrica etiqueta="Ventas de equilibrio" valor={fmtMoneda(r.ventasEquilibrio)} />
            {r.utilidadEstimada !== null && <Metrica etiqueta="Utilidad estimada" valor={fmtMoneda(r.utilidadEstimada)} />}
            {r.margenSeguridad !== null && <Metrica etiqueta="Margen de seguridad" valor={fmtPorcentaje(r.margenSeguridad)} />}
          </div>
          <GraficoEquilibrio precio={precio} costoVar={cv} fijos={fijos} equilibrio={r.unidadesEquilibrio} ventas={ventas} />
          <Significado alerta={r.alerta}>
            {r.unidadesEquilibrio === null
              ? 'Con este precio cada venta no alcanza a cubrir su propio costo, así que vender más solo aumenta la pérdida.'
              : `Hasta vender ${fmtNumero(r.unidadesEquilibrio)} unidades (${fmtMoneda(r.ventasEquilibrio)}) al mes solo cubres tus costos. Desde la unidad siguiente empiezas a ganar ${fmtMoneda(r.contribucionUnitaria)} por cada una.`}
          </Significado>
        </section>
      )}
      {precio <= 0 && <EstadoVacio titulo="Aquí verás tu punto de equilibrio">Escribe el precio de venta por unidad y te contamos cuántas unidades necesitas vender.</EstadoVacio>}
    </Pagina>
  );
}
