import type { ReactNode } from 'react';
import type { RutaId } from '../brand/nivelIconos';
import { useState } from 'react';
import { Icon } from '../components/Icon';
import { useToast } from '../hooks/useToast';
import { calculoNivel, cifra, type Calculo, type DatosCalculo } from './calculo';
import { opcionesAdivina } from './adivina';
import { Mira } from './Mira';

const Flecha = () => (
  <li className="tira-flecha" aria-hidden="true">
    <svg viewBox="0 0 40 40" width="40" height="40" focusable="false"><circle cx="20" cy="20" r="19" className="flecha-fondo" /><path d="M20 10v18m-8-8 8 8 8-8" className="flecha-trazo" /></svg>
  </li>
);

function Cab({ n, t }: { n: number; t: string }) {
  return <p className="paso-cab"><span className="paso-num" aria-hidden="true">{n}</span><span className="kicker">{t}</span></p>;
}

/** «Del sobre al número»: Mira (objeto) → Dibuja (diagrama) → Calcula (la cuenta con tu dato). Se apila con flechas ↓. */
export function TiraNivel({ ruta, numero, datos, dibujo }: { ruta: RutaId; numero: number; datos: DatosCalculo; dibujo: ReactNode }) {
  const c = calculoNivel(ruta, numero, datos);
  return (
    <section className="tira" aria-labelledby="tira-t">
      <h2 id="tira-t" className="solo-lector">Del sobre al número</h2>
      <ol className="tira-lista">
        <li className="paso paso-mira"><Cab n={1} t="Mira" /><Mira ruta={ruta} numero={numero} /></li>
        <Flecha />
        <li className="paso paso-dibuja"><Cab n={2} t="Dibuja" /><div className="lienzo">{dibujo}</div></li>
        <Flecha />
        <li className="paso paso-calcula">
          <Cab n={3} t="Calcula" />
          <Adivina c={c} />
        </li>
      </ol>
    </section>
  );
}

function Cuenta({ c }: { c: Calculo }) {
  return (
    <p className="cuenta" aria-label={c.lectura}>
      <span aria-hidden="true" className="cuenta-fila">
        {c.piezas.map((p, i) => <span key={i} className={p.tipo === 'o' ? 'cuenta-op' : 'cuenta-num'}>{p.t}{p.sup && <sup>{p.sup}</sup>}</span>)}
        <span className="cuenta-op">=</span>
      </span>
      <span aria-hidden="true" className="cuenta-res">{c.resultado}</span>
    </p>
  );
}

/**
 * «Adivina antes de ver»: se muestra la cuenta sin el resultado y tres opciones. Al elegir (o al saltar) se revela,
 * con refuerzo positivo. Si el resultado no es una cifra en dólares, se muestra directo.
 */
function Adivina({ c }: { c: Calculo }) {
  const opc = opcionesAdivina(c.resultado);
  const [visto, setVisto] = useState<null | { acerto: boolean | null }>(null);
  const avisar = useToast();
  if (!opc || visto) {
    return (
      <>
        <Cuenta c={c} />
        {visto && visto.acerto !== null && (
          <p className={`adivina-fb ${visto.acerto ? 'acierto' : 'intento'}`} role="status"><Icon nombre={visto.acerto ? 'check' : 'chispa'} size={20} strokeWidth={3} /> {visto.acerto ? '¡Bien, acertaste!' : '¡Buen intento!'}</p>
        )}
      </>
    );
  }
  const elegir = (valor: number) => {
    const acerto = valor === opc.correcta;
    setVisto({ acerto });
    avisar(acerto ? '¡Bien, acertaste!' : '¡Buen intento! Mira la cuenta.', acerto ? 'bien' : 'info');
  };
  return (
    <div className="adivina" role="group" aria-label="Adivina el resultado">
      <p className="cuenta-fila" aria-hidden="true">
        {c.piezas.map((p, i) => <span key={i} className={p.tipo === 'o' ? 'cuenta-op' : 'cuenta-num'}>{p.t}{p.sup && <sup>{p.sup}</sup>}</span>)}
        <span className="cuenta-op">=</span><span className="cuenta-num adivina-q">?</span>
      </p>
      <p className="solo-lector">¿Cuánto da?</p>
      <div className="adivina-opciones">
        {opc.valores.map((v) => <button key={v} type="button" className="btn adivina-op" onClick={() => elegir(v)}>{cifra(v)}</button>)}
      </div>
      <button type="button" className="btn enlace adivina-ver" aria-label="Ver la cuenta" onClick={() => setVisto({ acerto: null })}><Icon nombre="ojo" size={20} /> Ver</button>
    </div>
  );
}
