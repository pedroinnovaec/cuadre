import { useState } from 'react';
import { Link } from 'react-router-dom';
import { diagnostico, type Indicador, type PerfilNegocio } from '../core';
import { AlertaCard, Insignia } from '../components/AlertaCard';
import { CampoNumero } from '../components/CampoNumero';
import { Pagina } from '../components/Pagina';
import { Significado } from '../components/Significado';
import { PERFIL_EJEMPLO, PERFIL_VACIO, perfilCompleto, usePerfil } from '../hooks/usePerfil';
import { fmtDias, fmtMoneda, fmtNumero, fmtPorcentaje } from '../lib/format';

function valorIndicador(i: Indicador) {
  switch (i.formato) {
    case 'moneda': return fmtMoneda(i.valor);
    case 'porcentaje': return fmtPorcentaje(i.valor);
    case 'dias': return fmtDias(i.valor);
    default: return i.valor === null ? '—' : `${fmtNumero(i.valor)} unid.`;
  }
}

const PASOS = ['Tu negocio', 'Costos y caja', 'Por unidad'] as const;

export default function Inicio() {
  const [perfil, setPerfil] = usePerfil();
  const [editando, setEditando] = useState(!perfilCompleto(perfil));
  const [paso, setPaso] = useState(0);
  const set = <K extends keyof PerfilNegocio>(k: K, v: PerfilNegocio[K]) => setPerfil({ ...perfil, [k]: v });

  const mostrarForm = editando || !perfilCompleto(perfil);
  const d = !mostrarForm ? diagnostico(perfil) : null;

  return (
    <Pagina titulo={mostrarForm ? 'Cuéntanos de tu negocio' : 'Mi negocio'} intro={mostrarForm ? 'Con los números de un mes típico armamos tu diagnóstico. Se guardan solo en tu dispositivo.' : 'Así están tus números hoy.'}>
      {mostrarForm ? (
        <form className="card form-compacto" onSubmit={(e) => { e.preventDefault(); if (paso < 2) setPaso(paso + 1); else if (perfilCompleto(perfil)) { setEditando(false); setPaso(0); } }}>
          <ol className="pasos" aria-label="Pasos del formulario">
            {PASOS.map((p, i) => (
              <li key={p} className={i === paso ? 'actual' : i < paso ? 'hecho' : ''} aria-current={i === paso ? 'step' : undefined}>{i + 1}. {p}</li>
            ))}
          </ol>
          {paso === 0 && (
            <fieldset>
              <legend>Tu negocio</legend>
              <div className="campo">
                <label htmlFor="nombre">Nombre del negocio</label>
                <input id="nombre" type="text" value={perfil.nombre} placeholder="Ej: Tienda Doña Rosa" onChange={(e) => set('nombre', e.target.value)} />
              </div>
              <CampoNumero etiqueta="Ventas mensuales" valor={perfil.ventasMensuales} onCambio={(n) => set('ventasMensuales', n)} ayuda="Lo que realmente cobras en un mes, sin contar lo que te deben." ejemplo="Ej: 3000" />
              <CampoNumero etiqueta="Costo de lo vendido al mes" valor={perfil.costoVentasMensual} onCambio={(n) => set('costoVentasMensual', n)} ayuda="Lo que te costó comprar o producir lo que vendiste." ejemplo="Ej: 2100" />
            </fieldset>
          )}
          {paso === 1 && (
            <fieldset>
              <legend>Costos y caja</legend>
              <CampoNumero etiqueta="Costos fijos mensuales" valor={perfil.costosFijosMensuales} onCambio={(n) => set('costosFijosMensuales', n)} ayuda="Arriendo, sueldos, luz, agua, internet: se pagan aunque no vendas." ejemplo="Ej: 600" />
              <CampoNumero etiqueta="Efectivo disponible" valor={perfil.efectivoDisponible} onCambio={(n) => set('efectivoDisponible', n)} ayuda="Dinero en caja y bancos hoy." ejemplo="Ej: 800" />
              <CampoNumero etiqueta="Valor del inventario" valor={perfil.inventarioValor} onCambio={(n) => set('inventarioValor', n)} ayuda="Mercadería en bodega, valorada a lo que te costó." ejemplo="Ej: 1500" />
            </fieldset>
          )}
          {paso === 2 && (
            <fieldset>
              <legend>Por unidad</legend>
              <CampoNumero etiqueta="Precio promedio de venta (por unidad)" valor={perfil.precioPromedio} onCambio={(n) => set('precioPromedio', n)} ayuda="Promedio de lo que cobras por cada producto o servicio." ejemplo="Ej: 2.50" />
              <CampoNumero etiqueta="Costo variable por unidad" valor={perfil.costoVariableUnitario} onCambio={(n) => set('costoVariableUnitario', n)} ayuda="Lo que te cuesta cada unidad vendida (producto, empaque, comisión)." ejemplo="Ej: 1.75" />
            </fieldset>
          )}
          <div className="acciones acciones-form">
            {paso > 0 && <button type="button" className="btn secundario" onClick={() => setPaso(paso - 1)}>Atrás</button>}
            <button type="submit" className="btn" disabled={paso === 2 && !perfilCompleto(perfil)}>{paso < 2 ? 'Siguiente' : 'Ver mi diagnóstico'}</button>
          </div>
          {paso === 2 && !perfilCompleto(perfil) && <p className="ayuda">Para ver el diagnóstico necesitas ventas mensuales y precio promedio mayores a cero.</p>}
          <div className="acciones">
            <button type="button" className="btn enlace" onClick={() => { setPerfil(PERFIL_EJEMPLO); setPaso(0); }}>Usar un ejemplo (tienda de barrio)</button>
            <Link className="btn enlace" to="/ruta">Prefiero ver la ruta primero</Link>
          </div>
        </form>
      ) : d && (
        <>
          <div className={`resumen estado-${d.estadoGeneral}`}>
            <h2>{perfil.nombre || 'Tu negocio'}</h2>
            <Insignia estado={d.estadoGeneral} />
          </div>
          <div className="rejilla rejilla-ancha">
            {d.indicadores.map((i) => (
              <article key={i.clave} className={`card indicador estado-${i.alerta.estado}`} aria-label={i.etiqueta}>
                <h3>{i.etiqueta}</h3>
                <p className="valor-grande">{valorIndicador(i)}</p>
                <AlertaCard alerta={i.alerta} />
              </article>
            ))}
          </div>
          <Significado alerta={d.indicadores.find((i) => i.alerta.estado === 'peligro')?.alerta ?? d.indicadores.find((i) => i.alerta.estado === 'atencion')?.alerta ?? d.indicadores[0].alerta}>
            {d.utilidad >= 0
              ? `Después de pagar lo que cuesta lo vendido y tus costos fijos, te quedan unos ${fmtMoneda(d.utilidad)} al mes. `
              : `Cada mes gastas unos ${fmtMoneda(-d.utilidad)} más de lo que vendes. `}
            {d.flujo.diasSupervivencia !== null && `Con tu efectivo podrías cubrir tus gastos unos ${fmtDias(d.flujo.diasSupervivencia)} sin vender nada.`}
          </Significado>
          <nav className="card" aria-label="Siguientes pasos">
            <h3>Siguientes pasos</h3>
            <ul className="lista-enlaces">
              <li><Link to="/ruta">Sigue tu ruta, nivel por nivel</Link></li>
              <li><Link to="/precio">Revisa tu precio y margen</Link></li>
              <li><Link to="/equilibrio">Calcula tu punto de equilibrio</Link></li>
              <li><Link to="/flujo">Proyecta tu flujo de caja</Link></li>
              <li><Link to="/aprende">Aprende lo básico en 3 minutos</Link></li>
            </ul>
          </nav>
          <div className="acciones">
            <Link className="btn" to="/ruta">Ir a mi ruta</Link>
            <button type="button" className="btn secundario" onClick={() => { setEditando(true); setPaso(0); }}>Editar mis datos</button>
            <button type="button" className="btn enlace" onClick={() => { setPerfil(PERFIL_VACIO); setEditando(true); setPaso(0); }}>Borrar datos</button>
          </div>
        </>
      )}
    </Pagina>
  );
}
