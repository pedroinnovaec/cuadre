import { Link } from 'react-router-dom';
import { Icon } from './Icon';

interface Props {
  titulo: string;
  intro?: string;
  volver?: { a: string; texto: string };
  children: React.ReactNode;
}

export function Pagina({ titulo, intro, volver, children }: Props) {
  return (
    <>
      <header className="pagina-cab">
        {volver && <Link to={volver.a} className="volver"><Icon nombre="atras" size={16} /> {volver.texto}</Link>}
        <h1>{titulo}</h1>
        {intro && <p className="intro">{intro}</p>}
      </header>
      {children}
    </>
  );
}
