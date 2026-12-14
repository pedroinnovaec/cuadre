export function Metrica({ etiqueta, valor, nota, destacada }: { etiqueta: string; valor: string; nota?: string; destacada?: boolean }) {
  return (
    <div className={`metrica${destacada ? ' destacada' : ''}`}>
      <span className="metrica-etiqueta">{etiqueta}</span>
      <span className="metrica-valor">{valor}</span>
      {nota && <span className="metrica-nota">{nota}</span>}
    </div>
  );
}
