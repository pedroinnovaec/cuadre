import { Component, type ErrorInfo, type ReactNode } from 'react';
import { borrarDatosCuadre } from '../hooks/useLocalStorage';

interface Estado { fallo: boolean }

/** Si algo falla (por ejemplo, datos guardados dañados), muestra un mensaje amable y permite empezar de cero. */
export class ErrorBoundary extends Component<{ children: ReactNode }, Estado> {
  state: Estado = { fallo: false };
  static getDerivedStateFromError(): Estado { return { fallo: true }; }
  componentDidCatch(e: Error, info: ErrorInfo) { console.warn('Cuadre: error capturado', e.message, info.componentStack); }
  restablecer = () => {
    borrarDatosCuadre();
    window.location.hash = '#/';
    window.location.reload();
  };
  render() {
    if (!this.state.fallo) return this.props.children;
    return (
      <main className="error-pantalla" role="alert">
        <h1>Algo no salió como esperábamos</h1>
        <p>Puede que los datos guardados en este dispositivo estén dañados. Puedes restablecerlos y empezar de nuevo.</p>
        <p className="ayuda">Se borra solo lo de Cuadre en este dispositivo.</p>
        <button type="button" className="btn" onClick={this.restablecer}>Restablecer datos</button>
      </main>
    );
  }
}
