import { useState } from 'react';
import { ordenDeCompra } from '../core';
import { CampoNumero } from '../components/CampoNumero';
import { Metrica } from '../components/Metrica';
import { EstadoVacio } from '../components/EstadoVacio';
import { Pagina } from '../components/Pagina';
import { Significado } from '../components/Significado';
import { fmtDias, fmtMoneda, fmtNumero } from '../lib/format';

export default function Compras() {
  const [demanda, setDemanda] = useState(0);
  const [entrega, setEntrega] = useState(0);
  const [seguridad, setSeguridad] = useState(0);
  const [stock, setStock] = useState(0);
  const [costo, setCosto] = useState(0);
  const [ciclo, setCiclo] = useState(0);
  const [minimo, setMinimo] = useState(0);
  const [fijoPedido, setFijoPedido] = useState(0);
  const r = ordenDeCompra({ demandaDiaria: demanda, diasEntregaProveedor: entrega, diasSeguridad: seguridad, stockActual: stock, costoUnitario: costo, diasCiclo: ciclo, minimoProveedor: minimo || undefined, costoFijoPedido: fijoPedido });
  return (
    <Pagina titulo="Orden de compra" intro="Cuánto pedir y cuándo, para no quedarte sin producto ni inmovilizar dinero.">
      <section className="card" aria-label="Datos">
        <CampoNumero etiqueta="Venta diaria promedio" valor={demanda} onCambio={setDemanda} prefijo="" sufijo="unid./día" ejemplo="Ej: 20" />
        <CampoNumero etiqueta="Días que tarda el proveedor en entregar" valor={entrega} onCambio={setEntrega} prefijo="" sufijo="días" ejemplo="Ej: 3" />
        <CampoNumero etiqueta="Días de seguridad" valor={seguridad} onCambio={setSeguridad} prefijo="" sufijo="días" ayuda="Colchón por si hay retrasos o vendes más." ejemplo="Ej: 2" />
        <CampoNumero etiqueta="Stock actual" valor={stock} onCambio={setStock} prefijo="" sufijo="unid." ejemplo="Ej: 50" />
        <CampoNumero etiqueta="Costo por unidad" valor={costo} onCambio={setCosto} ejemplo="Ej: 1.75" />
        <CampoNumero etiqueta="Cada cuántos días compras" valor={ciclo} onCambio={setCiclo} prefijo="" sufijo="días" ayuda="Tu ciclo de compra habitual." ejemplo="Ej: 7" />
        <CampoNumero etiqueta="Compra mínima del proveedor (opcional)" valor={minimo} onCambio={setMinimo} prefijo="" sufijo="unid." ejemplo="Ej: 100" />
        <CampoNumero etiqueta="Costo fijo por pedido (opcional)" valor={fijoPedido} onCambio={setFijoPedido} ayuda="Transporte o gestión de cada pedido." ejemplo="Ej: 5" />
      </section>
      {demanda > 0 && (
        <section aria-live="polite">
          <h2>Resultado</h2>
          <div className="rejilla">
            <Metrica etiqueta="Cantidad sugerida a pedir" valor={`${fmtNumero(r.cantidadSugerida)} unid.`} destacada />
            <Metrica etiqueta="Costo total del pedido" valor={fmtMoneda(r.costoTotalOc)} />
            <Metrica etiqueta="Costo real por unidad" valor={fmtMoneda(r.costoUnitarioPuesto)} />
            <Metrica etiqueta="Punto de reorden" valor={`${fmtNumero(r.puntoReorden)} unid.`} nota={`Incluye ${fmtNumero(r.stockSeguridad)} de seguridad`} />
            <Metrica etiqueta="Cobertura actual" valor={fmtDias(r.diasCoberturaActual)} />
          </div>
          <Significado alerta={r.alerta}>
            {r.debePedirYa ? 'Tu stock ya está en el nivel en que conviene pedir. ' : 'Todavía no necesitas pedir. '}
            {`Pedir ${fmtNumero(r.cantidadSugerida)} unidades te costaría ${fmtMoneda(r.costoTotalOc)} y te cubriría hasta tu próxima compra.`}
          </Significado>
        </section>
      )}
      {demanda <= 0 && <EstadoVacio titulo="Aquí verás cuánto pedir">Escribe cuántas unidades vendes al día y te calculamos cuándo y cuánto reponer.</EstadoVacio>}
    </Pagina>
  );
}
