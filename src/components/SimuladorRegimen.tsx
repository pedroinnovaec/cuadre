import { useId } from 'react';
import { TOPES_RIMPE, calcularEmpresaVariable, regimenPorVentas } from '../core';
import { mesesIngresados, useVentasVariables } from '../hooks/useDosIngresos';
import { usePerfil } from '../hooks/usePerfil';
import { useVentas } from '../hooks/useSueldo';
import { consejoMesBajo, consejoRegimen } from '../lib/cuadri';
import { fmtMoneda } from '../lib/format';
import { CampoNumero } from './CampoNumero';
import { CamposMeses } from './CamposMeses';
import { Cuadri } from './Cuadri';
import { Icon } from './Icon';
import { Sello } from './Sello';

/** Nivel 4 de empresa: según tus ventas (fijas y variables), en qué régimen caes y qué tan cerca estás del tope. */
export function SimuladorRegimen() {
  const [ventas, setVentas] = useVentas();
  const [vv, setVv] = useVentasVariables();
  const [perfil] = usePerfil();
  const id = useId();
  const variable = vv.activo;
  const llenos = mesesIngresados(vv.meses);
  const hay = ventas > 0 || (variable && llenos.length > 0);
  const sencillo = regimenPorVentas(ventas);
  const v = calcularEmpresaVariable({
    ventasFijasMensuales: ventas,
    ventasVariablesMensuales: variable ? llenos : [],
    costosFijosMensuales: perfil.costosFijosMensuales > 0 ? perfil.costosFijosMensuales : undefined,
    efectivo: perfil.efectivoDisponible > 0 ? perfil.efectivoDisponible : undefined,
  });
  const sig = v.margenAlTope;
  const faltaSencillo = sencillo.regimen === 'RIMPE Negocio Popular' ? sencillo.faltaNegocioPopular : sencillo.regimen === 'RIMPE Emprendedor' ? sencillo.faltaEmprendedor : null;
  const uso = v.proximoTope ? Math.min(100, Math.round((v.ventasAnuales / v.proximoTope) * 100)) : 100;
  return (
    <div className="sim-regimen">
      <CampoNumero etiqueta={variable ? 'Ventas fijas al mes' : 'Tus ventas al mes'} valor={ventas} onCambio={setVentas} ejemplo="Ej: 1500" />
      <div className="interruptor-fila">
        <span className="interruptor-pic" aria-hidden="true"><Icon nombre="comision" size={24} /></span>
        <span id={`${id}-t`} className="interruptor-texto">Ventas que cambian por mes</span>
        <button type="button" role="switch" aria-checked={variable} aria-labelledby={`${id}-t`} className={`interruptor${variable ? ' on' : ''}`} onClick={() => setVv({ ...vv, activo: !variable })}>
          <span className="interruptor-bola" aria-hidden="true">{variable && <Icon nombre="check" size={14} strokeWidth={3.5} />}</span>
        </button>
      </div>
      {variable && <CamposMeses leyenda="Ventas extra de cada mes" aria="Ventas variables" meses={vv.meses} onCambio={(m) => setVv({ ...vv, meses: m })} />}

      {hay ? (
        <div className="resumen-ded" role="status" aria-live="polite">
          <p>Ventas al año: <strong>{fmtMoneda(variable ? v.ventasAnuales : sencillo.ventasAnuales, true)}</strong>.</p>
          <p>Régimen que te corresponde: <strong>{variable ? v.regimen : sencillo.regimen}</strong>.</p>
          {variable ? (
            <>
              {sig !== null && v.proximoTopeNombre && (
                <>
                  <div className="medidor" role="img" aria-label={`Llevas ${uso} % del tope de ${v.proximoTopeNombre}`}><i style={{ width: `${uso}%` }} /></div>
                  <p>Margen al tope: <strong>{fmtMoneda(sig, true)}</strong> al año.</p>
                </>
              )}
              <p>Mes bajo: <strong>{fmtMoneda(v.mesBajo, true)}</strong> · mes alto: {fmtMoneda(v.mesAlto, true)}.</p>
              {v.cubreCostosMesBajo === false && <p>Te faltan <strong>{fmtMoneda(v.deficitMesBajo, true)}</strong> en el mes bajo{v.mesesColchon !== null && <>; tu colchón aguanta <strong>{v.mesesColchon.toFixed(1).replace('.', ',')} meses</strong></>}.</p>}
              {v.cubreCostosMesBajo === true && <p>En tu mes bajo cubres tus costos fijos.</p>}
              {v.cubreCostosMesBajo === null && <p className="ayuda">Con tus costos fijos (en «Mi negocio») calculamos tu colchón.</p>}
            </>
          ) : (
            faltaSencillo !== null && <p>Te faltan {fmtMoneda(faltaSencillo, true)} al año para pasar al siguiente tope.</p>
          )}
        </div>
      ) : (
        <p className="ayuda">Escribe tus ventas y te decimos en qué régimen caes.</p>
      )}
      {hay && <Cuadri frase={consejoRegimen({ ventasAnuales: v.ventasAnuales, margenAlTope: v.margenAlTope, proximoTope: v.proximoTope })} />}
      {hay && variable && <Cuadri frase={consejoMesBajo({ cubre: v.cubreCostosMesBajo, mesesColchon: v.mesesColchon })} />}
      <p className="ayuda">Topes al año: {fmtMoneda(TOPES_RIMPE.negocioPopular.valor, true)} <Sello verificado={TOPES_RIMPE.negocioPopular.verificado} fuente={TOPES_RIMPE.negocioPopular.fuente} detalle /> y {fmtMoneda(TOPES_RIMPE.emprendedor.valor, true)} <Sello verificado={TOPES_RIMPE.emprendedor.verificado} fuente={TOPES_RIMPE.emprendedor.fuente} detalle />. Cálculo simplificado.</p>
    </div>
  );
}
