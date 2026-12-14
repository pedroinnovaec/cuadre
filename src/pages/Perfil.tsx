import { useId, useState } from 'react';
import { Icon } from '../components/Icon';
import { Pagina } from '../components/Pagina';
import { useToast } from '../hooks/useToast';
import { borrarDatosCuadre } from '../hooks/useLocalStorage';
import { REGIMENES, TAMANOS_LETRA, usePerfilUsuarioCompleto, type Entorno, type PerfilUsuario, type TamanoLetra } from '../hooks/usePerfilUsuario';

const esIso = (x: string) => /^\d{4}-\d{2}-\d{2}$/.test(x);

export default function Perfil() {
  const { perfil, setPerfil } = usePerfilUsuarioCompleto();
  const [b, setB] = useState<PerfilUsuario>(perfil);
  const [confirmar, setConfirmar] = useState(false);
  const avisar = useToast();
  const id = useId();
  const cambio = JSON.stringify(b) !== JSON.stringify(perfil);
  const set = (c: Partial<PerfilUsuario>) => setB((p) => ({ ...p, ...c }));
  const fecha = (k: 'inicioRimpeEmprendedor' | 'fechaPatente') => (e: React.ChangeEvent<HTMLInputElement>) =>
    set({ [k]: esIso(e.target.value) ? e.target.value : undefined });

  const guardar = (e: React.FormEvent) => {
    e.preventDefault();
    setPerfil({ ...b, nombre: b.nombre.trim(), configurado: true });
    avisar('Guardado en tu dispositivo.');
  };

  return (
    <Pagina titulo="Mi perfil" intro="Cuadre usa esto para avisarte tus fechas. Se queda en tu dispositivo." volver={{ a: '/ruta', texto: 'Tu ruta' }}>
      <form className="card form-perfil" onSubmit={guardar} aria-label="Datos de tu perfil">
        <div className="campo">
          <label htmlFor={`${id}-nombre`}>Tu nombre</label>
          <input id={`${id}-nombre`} type="text" value={b.nombre} maxLength={40} autoComplete="given-name" placeholder="Ej: Rosa" onChange={(e) => set({ nombre: e.target.value })} />
        </div>
        <div className="campo">
          <label htmlFor={`${id}-noveno`}>Noveno dígito de tu cédula o RUC</label>
          <select id={`${id}-noveno`} value={b.novenoDigito} onChange={(e) => set({ novenoDigito: Number(e.target.value) })} aria-describedby={`${id}-noveno-a`}>
            {Array.from({ length: 10 }, (_, i) => <option key={i} value={i}>{i}</option>)}
          </select>
          <p className="ayuda" id={`${id}-noveno-a`}>Define tu día de declaración.</p>
        </div>

        <fieldset className="campo">
          <legend>¿Qué ves al abrir?</legend>
          <div className="opciones" role="radiogroup" aria-label="Entorno por defecto">
            {([['dependencia', 'Con sueldo', 'sueldo'], ['empresa', 'Mi negocio', 'negocio']] as [Entorno, string, 'sueldo' | 'negocio'][]).map(([v, t, ic]) => (
              <label key={v} className={`opcion${b.entorno === v ? ' sel' : ''}`}>
                <input type="radio" name={`${id}-entorno`} value={v} checked={b.entorno === v} onChange={() => set({ entorno: v })} />
                <Icon nombre={ic} size={22} /><span>{t}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {b.entorno === 'empresa' && (
          <>
            <div className="campo">
              <label htmlFor={`${id}-regimen`}>Tu régimen</label>
              <select id={`${id}-regimen`} value={b.regimen ?? ''} onChange={(e) => set({ regimen: REGIMENES.find((r) => r === e.target.value) })}>
                <option value="">Aún no sé</option>
                {REGIMENES.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div className="campo">
              <label htmlFor={`${id}-rimpe`}>Inicio en RIMPE Emprendedor</label>
              <input id={`${id}-rimpe`} type="date" value={b.inicioRimpeEmprendedor ?? ''} onChange={fecha('inicioRimpeEmprendedor')} />
              <p className="ayuda">Para avisarte cuando cumplas 3 años.</p>
            </div>
          </>
        )}
        <div className="campo">
          <label htmlFor={`${id}-patente`}>Fecha de tu patente municipal</label>
          <input id={`${id}-patente`} type="date" value={b.fechaPatente ?? ''} onChange={fecha('fechaPatente')} />
          <p className="ayuda">Tu municipio fija la fecha. Escríbela tú.</p>
        </div>

        <fieldset className="campo">
          <legend>Tamaño de letra</legend>
          <div className="opciones opciones-3" role="radiogroup" aria-label="Tamaño de letra">
            {(Object.keys(TAMANOS_LETRA) as TamanoLetra[]).map((t) => (
              <label key={t} className={`opcion opcion-letra${b.tamanoLetra === t ? ' sel' : ''}`}>
                <input type="radio" name={`${id}-letra`} value={t} checked={b.tamanoLetra === t} onChange={() => set({ tamanoLetra: t })} />
                <span style={{ fontSize: `${TAMANOS_LETRA[t].px}px`, fontWeight: 700 }} aria-hidden="true">Aa</span>
                <span>{TAMANOS_LETRA[t].nombre}</span>
                <span className="ayuda">{TAMANOS_LETRA[t].px} px</span>
              </label>
            ))}
          </div>
          <p className="vista-previa" style={{ fontSize: `${TAMANOS_LETRA[b.tamanoLetra].px}px` }}>
            <strong>Vista previa:</strong> Con $510 al mes, tu IESS es $48,20.
          </p>
        </fieldset>

        <div className="acciones acciones-form">
          <button type="submit" className="btn" disabled={!cambio}><Icon nombre="check" size={18} strokeWidth={3} /> Guardar</button>
          {cambio && <button type="button" className="btn secundario" onClick={() => setB(perfil)}>Deshacer</button>}
        </div>
      </form>

      <section className="card" aria-labelledby={`${id}-borrar`}>
        <h2 id={`${id}-borrar`}>Tus datos</h2>
        <p className="ayuda">Todo se guarda solo en este dispositivo.</p>
        {!confirmar ? (
          <button type="button" className="btn secundario" onClick={() => setConfirmar(true)}>Borrar mis datos</button>
        ) : (
          <div className="acciones" role="alertdialog" aria-label="Confirmar borrado">
            <p className="ayuda">¿Seguro? No se puede deshacer.</p>
            <button type="button" className="btn" onClick={() => { borrarDatosCuadre(); window.location.reload(); }}>Sí, borrar</button>
            <button type="button" className="btn secundario" onClick={() => setConfirmar(false)}>Cancelar</button>
          </div>
        )}
      </section>
    </Pagina>
  );
}
