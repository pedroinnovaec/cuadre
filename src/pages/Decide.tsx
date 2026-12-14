import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CaraCuadri } from '../credito/Pictos';
import { CampoNumero } from '../components/CampoNumero';
import { Icon } from '../components/Icon';
import { Metrica } from '../components/Metrica';
import { Pagina } from '../components/Pagina';
import { deudaOAhorro, evaluarPrestamo, type Veredicto } from '../core/decisiones';
import { ENTIDADES } from '../content/ecuador/bancos';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useSueldo } from '../hooks/useSueldo';
import { armarPregunta, preguntarIa, responderLocal, urlIaValida, type Respuesta } from '../lib/asesor';
import { fmtMoneda } from '../lib/format';

const PRODUCTOS = ENTIDADES.flatMap((e) => e.productos.filter((p) => p.tasaEfectivaAnual.valor !== null).map((p) => ({ id: p.id, texto: `${e.nombre} · ${p.nombre}`, tasa: p.tasaEfectivaAnual.valor as number, tipo: p.tipoTasa, nota: p.nota })));

const VER: Record<Veredicto, { icono: 'check' | 'alerta' | 'peligro'; clase: string; titulo: string; frase: string }> = {
  adelante: { icono: 'check', clase: 'card-bien', titulo: 'Adelante', frase: 'La cuota cabe en tu ingreso.' },
  'con-cuidado': { icono: 'alerta', clase: 'card-atencion', titulo: 'Con cuidado', frase: 'La cuota ya pesa. Revisa el costo total.' },
  'mejor-no': { icono: 'peligro', clase: 'card-peligro', titulo: 'Mejor no', frase: 'La cuota pasa de tu límite sano.' },
};

type Tema = 'prestamo' | 'deuda' | 'pregunta';

function Prestamo({ ingresoInicial }: { ingresoInicial: number }) {
  const [prod, setProd] = useState(PRODUCTOS[0].id);
  const [monto, setMonto] = useState(3000);
  const [meses, setMeses] = useState(24);
  const [ingreso, setIngreso] = useState(ingresoInicial);
  const [otras, setOtras] = useState(0);
  const p = PRODUCTOS.find((x) => x.id === prod) ?? PRODUCTOS[0];
  const r = evaluarPrestamo({ monto, meses, tasaEfectivaAnual: p.tasa, ingresoMensual: ingreso, otrasCuotas: otras });
  const v = r ? VER[r.veredicto] : null;
  return (
    <div className="dos-col">
      <div className="col-a">
        <section className="card" aria-label="Tu préstamo">
          <div className="campo">
            <label htmlFor="dc-prod">¿Dónde lo pides?</label>
            <select id="dc-prod" value={prod} onChange={(e) => setProd(e.target.value)}>
              {PRODUCTOS.map((x) => <option key={x.id} value={x.id}>{x.texto}</option>)}
            </select>
            <p className="ayuda">{p.tipo === 'tope BCE' ? 'Usamos el tope del BCE: tu tasa puede ser menor.' : '«Desde»: confirma tu tasa en la entidad.'} Tasa: {(p.tasa * 100).toFixed(2).replace('.', ',')} %</p>
          </div>
          <CampoNumero etiqueta="Monto" valor={monto} onCambio={setMonto} ejemplo="Ej: 3000" />
          <CampoNumero etiqueta="Plazo" valor={meses} onCambio={(n) => setMeses(Math.trunc(n))} prefijo="" sufijo="meses" paso="1" />
          <CampoNumero etiqueta="Ingreso al mes" valor={ingreso} onCambio={setIngreso} />
          <CampoNumero etiqueta="Otras cuotas que ya pagas" valor={otras} onCambio={setOtras} ayuda="Tarjetas, préstamos, cooperativas." />
        </section>
      </div>
      <div className="col-b">
        {r && v ? (
          <section className={`card decision ${v.clase}`} aria-live="polite" aria-label="Decisión">
            <p className="decision-icono"><Icon nombre={v.icono} size={34} strokeWidth={3} /></p>
            <h2>{v.titulo}</h2>
            <p>{v.frase}</p>
            <div className="rejilla">
              <Metrica etiqueta="Cuota al mes" valor={fmtMoneda(r.cuota, true)} destacada />
              <Metrica etiqueta="Pesa en tu ingreso" valor={Number.isFinite(r.ratio) ? `${Math.round(r.ratio * 100)} %` : '—'} nota="con tus otras cuotas" />
              <Metrica etiqueta="Intereses" valor={fmtMoneda(r.intereses, true)} />
              <Metrica etiqueta="Pagas en total" valor={fmtMoneda(r.totalPagado, true)} />
            </div>
            <p className="ayuda">Regla práctica de enseñanza: bajo 20 % cómodo, hasta 35 % ajustado, más es riesgoso.</p>
            <Link to="/credito" className="btn secundario"><Icon nombre="comision" size={18} /> Comparar ofertas</Link>
          </section>
        ) : <p className="ayuda">Escribe un monto y un plazo.</p>}
      </div>
    </div>
  );
}

function Deuda() {
  const [deuda, setDeuda] = useState(16);
  const [ahorro, setAhorro] = useState(5);
  const r = deudaOAhorro(deuda / 100, ahorro / 100);
  const txt = r === 'pagar-deuda' ? ['Paga la deuda', `Tu deuda cuesta ${deuda} % y ahorrar rinde ${ahorro} %. Pagar es la mejor «inversión».`]
    : r === 'ahorrar' ? ['Ahorra', `Ahorrar rinde ${ahorro} % y tu deuda cuesta ${deuda} %. Guarda, pero no dejes de pagar la cuota.`]
    : ['Da casi igual', 'Las tasas son parecidas: guarda un colchón y paga con calma.'];
  return (
    <div className="dos-col">
      <section className="card col-a" aria-label="Tus tasas">
        <CampoNumero etiqueta="Lo que te cuesta la deuda al año" valor={deuda} onCambio={setDeuda} prefijo="" sufijo="%" />
        <CampoNumero etiqueta="Lo que te rinde ahorrar al año" valor={ahorro} onCambio={setAhorro} prefijo="" sufijo="%" />
      </section>
      <section className="card decision card-marca col-b" aria-live="polite">
        <p className="decision-icono"><Icon nombre="equilibrio" size={34} strokeWidth={3} /></p>
        <h2>{txt[0]}</h2>
        <p>{txt[1]}</p>
      </section>
    </div>
  );
}

function Pregunta({ ctx }: { ctx: { sueldo: number; nivel: number | null; cuotaPct: number | null } }) {
  const [q, setQ] = useState('');
  const [url, setUrl] = useLocalStorage<string>('cuadre.ia.url', '', (x) => (typeof x === 'string' && (x === '' || urlIaValida(x)) ? x : null));
  const [res, setRes] = useState<Respuesta | null>(null);
  const [aviso, setAviso] = useState('');
  const [espera, setEspera] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const preguntar = async () => {
    setAviso(''); setRes(null);
    if (url) {
      setEspera(true);
      const r = await preguntarIa(url, q, ctx);
      setEspera(false);
      if (r.ok) { setRes({ texto: r.texto }); return; }
      setAviso(`${r.motivo} Te respondo con mis reglas.`);
    }
    setRes(responderLocal(q, ctx));
  };
  const copiar = async () => {
    try { await navigator.clipboard.writeText(armarPregunta(q, ctx)); setCopiado(true); } catch { setAviso('No pude copiar. Selecciona y copia tu pregunta.'); }
  };
  return (
    <div className="dos-col">
      <section className="card col-a" aria-label="Pregunta">
        <div className="asesor-cab"><CaraCuadri size={52} /><p><strong>Cuadri Decide</strong><br /><span className="ayuda">Pregunta con tus palabras.</span></p></div>
        <div className="campo">
          <label htmlFor="dc-q">Tu pregunta</label>
          <textarea id="dc-q" rows={4} maxLength={400} value={q} onChange={(e) => { setQ(e.target.value); setCopiado(false); }} placeholder="Ej: ¿Me conviene pedir un quirografario?" />
        </div>
        <div className="acciones">
          <button type="button" className="btn" disabled={espera || !q.trim()} onClick={preguntar}><Icon nombre="chispa" size={18} /> {espera ? 'Pensando…' : 'Preguntar'}</button>
          <button type="button" className="btn secundario" disabled={!q.trim()} onClick={copiar}>{copiado ? 'Copiado' : 'Copiar para mi IA'}</button>
        </div>
        <details className="ia-propia">
          <summary>Conectar mi propia IA</summary>
          <p className="ayuda">Pon la dirección https de tu IA. Recibe tu pregunta y tus cifras (sueldo, nivel) y responde {'{"respuesta": "…"}'}. Sin dirección, nada sale de tu teléfono.</p>
          <div className="campo"><label htmlFor="dc-url">Dirección de tu IA</label><input id="dc-url" type="url" inputMode="url" value={url} placeholder="https://…" onChange={(e) => { const v = e.target.value.trim(); if (v === '' || urlIaValida(v)) setUrl(v); }} /></div>
        </details>
      </section>
      <section className="col-b" aria-live="polite" aria-label="Respuesta">
        {aviso && <p className="ayuda">{aviso}</p>}
        {res && (
          <div className="card card-sol decision">
            <p>{res.texto}</p>
            {res.ir && <Link to={res.ir.ruta} className="btn secundario">{res.ir.etiqueta} <Icon nombre="flecha" size={16} /></Link>}
          </div>
        )}
      </section>
    </div>
  );
}

export default function Decide() {
  const { datos, resultado } = useSueldo();
  const [tema, setTema] = useState<Tema>('prestamo');
  const ctx = useMemo(() => ({ sueldo: datos.sueldo, nivel: datos.sueldo > 0 ? resultado.nivel : null, cuotaPct: null }), [datos.sueldo, resultado.nivel]);
  const temas: { id: Tema; texto: string; icono: 'comision' | 'equilibrio' | 'chispa' }[] = [
    { id: 'prestamo', texto: '¿Pido un préstamo?', icono: 'comision' },
    { id: 'deuda', texto: '¿Pago o ahorro?', icono: 'equilibrio' },
    { id: 'pregunta', texto: 'Pregúntale a Cuadri', icono: 'chispa' },
  ];
  return (
    <Pagina titulo="Decide con números" intro="Tu apoyo para decidir.">
      <div className="temas-decide" role="radiogroup" aria-label="Qué decisión">
        {temas.map((t) => (
          <button key={t.id} type="button" role="radio" aria-checked={tema === t.id} className={tema === t.id ? 'activo' : ''} onClick={() => setTema(t.id)}>
            <Icon nombre={t.icono} size={26} /><span>{t.texto}</span>
          </button>
        ))}
      </div>
      {tema === 'prestamo' && <Prestamo ingresoInicial={datos.sueldo} />}
      {tema === 'deuda' && <Deuda />}
      {tema === 'pregunta' && <Pregunta ctx={ctx} />}
    </Pagina>
  );
}
