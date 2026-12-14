import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react';
import { ContextoToast, type Avisar, type TonoAviso } from '../hooks/useToast';
import { Icon } from './Icon';

interface Aviso { id: number; texto: string; tono: TonoAviso }

/** Avisos cortos que un lector de pantalla anuncia (role=status) y que se pueden cerrar. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [avisos, setAvisos] = useState<Aviso[]>([]);
  const n = useRef(0);
  const cerrar = useCallback((id: number) => setAvisos((a) => a.filter((x) => x.id !== id)), []);
  const avisar = useCallback<Avisar>((texto, tono = 'bien') => {
    const id = ++n.current;
    setAvisos((a) => [...a.slice(-2), { id, texto, tono }]);
    window.setTimeout(() => cerrar(id), 4500);
  }, [cerrar]);
  const valor = useMemo(() => avisar, [avisar]);
  return (
    <ContextoToast.Provider value={valor}>
      {children}
      <div className="toasts" role="status" aria-live="polite" aria-atomic="false">
        {avisos.map((a) => (
          <p key={a.id} className={`toast toast-${a.tono}`}>
            <Icon nombre={a.tono === 'bien' ? 'check' : 'info'} size={18} strokeWidth={3} />
            <span>{a.texto}</span>
            <button type="button" className="toast-x" aria-label="Cerrar aviso" onClick={() => cerrar(a.id)}><Icon nombre="peligro" size={16} /></button>
          </p>
        ))}
      </div>
    </ContextoToast.Provider>
  );
}
