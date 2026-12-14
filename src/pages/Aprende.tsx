import { Link, useParams } from 'react-router-dom';
import { LECCIONES } from '../content/lecciones';
import { useEffect } from 'react';
import { Pagina } from '../components/Pagina';
import { useLeidas } from '../hooks/useRuta';

export function Aprende() {
  return (
    <Pagina titulo="Aprende en 3 minutos" intro="Lecciones cortas con ejemplos de negocios ecuatorianos.">
      <ul className="lista-lecciones">
        {LECCIONES.map((l, i) => (
          <li key={l.id}>
            <Link to={`/aprende/${l.id}`} className="card leccion-item">
              <span className="num" aria-hidden="true">{i + 1}</span>
              <span><strong>{l.titulo}</strong><br /><span className="ayuda">{l.minutos} min de lectura</span></span>
            </Link>
          </li>
        ))}
      </ul>
    </Pagina>
  );
}

export function LeccionDetalle() {
  const { id } = useParams();
  const idx = LECCIONES.findIndex((l) => l.id === id);
  const l = LECCIONES[idx];
  const { marcar } = useLeidas();
  useEffect(() => { if (l) marcar(l.id); }, [l, marcar]);
  if (!l) {
    return <Pagina titulo="Lección no encontrada"><Link to="/aprende">Volver a las lecciones</Link></Pagina>;
  }
  const sig = LECCIONES[idx + 1];
  return (
    <Pagina titulo={l.titulo}>
      <p><Link to="/aprende">← Todas las lecciones</Link></p>
      <blockquote className="analogia"><strong>Piénsalo así:</strong> {l.analogia}</blockquote>
      <section aria-label="Pasos">
        <ol className="pasos-leccion">
          {l.pasos.map((p, i) => <li key={i}>{p}</li>)}
        </ol>
      </section>
      <section className="card" aria-labelledby="caso-t">
        <h2 id="caso-t">Mini-caso</h2>
        <p>{l.miniCaso.situacion}</p>
        <p><strong>{l.miniCaso.pregunta}</strong></p>
        <details>
          <summary>Ver respuesta</summary>
          <p>{l.miniCaso.respuesta}</p>
        </details>
      </section>
      <div className="alerta estado-atencion"><strong>Error común</strong><p>{l.errorComun}</p></div>
      <div className="acciones">
        {l.calculadora && <Link className="btn" to={l.calculadora}>Probar en la calculadora</Link>}
        {sig && <Link className="btn secundario" to={`/aprende/${sig.id}`}>Siguiente lección</Link>}
      </div>
    </Pagina>
  );
}
