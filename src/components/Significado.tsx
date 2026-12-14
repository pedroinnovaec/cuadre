import { useId } from 'react';
import type { Alerta } from '../core';
import { AlertaCard } from './AlertaCard';
import { Icon } from './Icon';

export function Significado({ children, alerta }: { children: React.ReactNode; alerta?: Alerta }) {
  const id = useId();
  return (
    <section className="significado" aria-labelledby={id}>
      <h3 id={id}><Icon nombre="estrella" size={18} /> ¿Qué significa esto para tu negocio?</h3>
      <p>{children}</p>
      {alerta && <AlertaCard alerta={alerta} />}
    </section>
  );
}
