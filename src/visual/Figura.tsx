import { useId, type ReactNode } from 'react';

interface Props {
  /** Alto del lienzo; el ancho es siempre 340. */
  alto: number;
  /** Título accesible corto. */
  titulo: string;
  /** Descripción para lector de pantalla: qué muestra y con qué valores. */
  desc: string;
  children: (ids: { patron: (n: string) => string }) => ReactNode;
}

/** Marco común de los diagramas: SVG con role="img", <title> y <desc>; los colores vienen de las variables del nivel. */
export function Figura({ alto, titulo, desc, children }: Props) {
  const uid = useId().replace(/:/g, '');
  return (
    <figure className="figura">
      <svg className="dg" viewBox={`0 0 340 ${alto}`} role="img" aria-labelledby={`${uid}t ${uid}d`} focusable="false">
        <title id={`${uid}t`}>{titulo}</title>
        <desc id={`${uid}d`}>{desc}</desc>
        <defs>
          <pattern id={`${uid}-rayas`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="8" height="8" className="dg-fondo-suave" />
            <rect width="3" height="8" className="dg-acento" opacity=".55" />
          </pattern>
          <pattern id={`${uid}-puntos`} width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" className="dg-fondo-suave" />
            <circle cx="4" cy="4" r="1.6" className="dg-acento" opacity=".7" />
          </pattern>
        </defs>
        {children({ patron: (n) => `url(#${uid}-${n})` })}
      </svg>
    </figure>
  );
}
