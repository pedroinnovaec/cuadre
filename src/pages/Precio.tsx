import { useState } from 'react';
import { analizarPrecio, PARAMETROS_POR_DEFECTO } from '../core';
import { CampoNumero } from '../components/CampoNumero';
import { Cuadri } from '../components/Cuadri';
import { consejoMargen } from '../lib/cuadri';
import { Metrica } from '../components/Metrica';
import { EstadoVacio } from '../components/EstadoVacio';
import { Pagina } from '../components/Pagina';
import { Significado } from '../components/Significado';
import { usePerfil } from '../hooks/usePerfil';
import { fmtMoneda, fmtPorcentaje } from '../lib/format';

export default function Precio() {
  const [perfil] = usePerfil();
  const [costo, setCosto] = useState(perfil.costoVariableUnitario);
  const [otros, setOtros] = useState(0);
  const [precio, setPrecio] = useState(perfil.precioPromedio);
  const [comision, setComision] = useState(0);
  const [iva, setIva] = useState(PARAMETROS_POR_DEFECTO.tasaIva * 100);
  const r = analizarPrecio({ costoUnitario: costo, otrosVariablesUnitarios: otros, precio, comisionPct: comision / 100, tasaIva: iva / 100 });
  const listo = precio > 0;
  return (
    <Pagina titulo="¿A qué precio vender?" intro="Descubre cuánto ganas realmente en cada venta. Ingresa precios SIN IVA.">
      <section className="card" aria-label="Datos">
        <CampoNumero etiqueta="Costo del producto (por unidad)" valor={costo} onCambio={setCosto} ayuda="Lo que pagas por cada unidad al proveedor." ejemplo="Ej: 1.75" />
        <CampoNumero etiqueta="Otros costos por unidad" valor={otros} onCambio={setOtros} ayuda="Empaque, transporte, bolsa, etc." ejemplo="Ej: 0.10" />
        <CampoNumero etiqueta="Precio de venta (sin IVA)" valor={precio} onCambio={setPrecio} ayuda="Lo que cobras al cliente antes de IVA." ejemplo="Ej: 2.50" />
        <CampoNumero etiqueta="Comisión sobre la venta" valor={comision} onCambio={setComision} prefijo="" sufijo="%" ayuda="Tarjeta, delivery o plataforma." ejemplo="Ej: 5" />
        <CampoNumero etiqueta="IVA" valor={iva} onCambio={setIva} prefijo="" sufijo="%" ayuda="Solo para mostrar el precio final al cliente." ejemplo="Ej: 15" />
      </section>
      {listo && (
        <section aria-live="polite">
          <h2>Resultado</h2>
          <div className="rejilla">
            <Metrica etiqueta="Costo real por unidad" valor={fmtMoneda(r.costoRealUnitario)} />
            <Metrica etiqueta="Ganancia por unidad" valor={fmtMoneda(r.utilidadUnitaria)} destacada />
            <Metrica etiqueta="Precio con IVA" valor={fmtMoneda(r.precioConIva)} />
          </div>
          <div className="lado-a-lado">
            <div className="card">
              <h3>Margen bruto</h3>
              <p className="valor-grande">{fmtPorcentaje(r.margenBruto)}</p>
              <p className="ayuda">De cada $100 que vendes, ganas ${r.margenBruto === null ? '—' : (r.margenBruto * 100).toFixed(0)}. Nunca pasa de 100%.</p>
            </div>
            <div className="card">
              <h3>Margen sobre costo</h3>
              <p className="valor-grande">{fmtPorcentaje(r.margenSobreCosto)}</p>
              <p className="ayuda">Cuánto le sumas al costo. Puede pasar de 100%. No es lo mismo que el margen bruto.</p>
            </div>
          </div>
          <Cuadri frase={consejoMargen(r.margenBruto)} />
          <Significado alerta={r.alerta}>
            {`Por cada unidad que vendes a ${fmtMoneda(precio)}, te quedan ${fmtMoneda(r.utilidadUnitaria)} después de su costo real. `}
            {r.margenBruto !== null && r.margenSobreCosto !== null && `Es un margen bruto de ${fmtPorcentaje(r.margenBruto)}, que equivale a sumarle ${fmtPorcentaje(r.margenSobreCosto)} al costo.`}
          </Significado>
        </section>
      )}
      {!listo && <EstadoVacio titulo="Aquí verás tu resultado">Escribe el precio de venta y te mostramos cuánto ganas en cada unidad.</EstadoVacio>}
    </Pagina>
  );
}
