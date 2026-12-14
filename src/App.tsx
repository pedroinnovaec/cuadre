import Agenda from './pages/Agenda';
import Credito from './pages/Credito';
import Aportes from './pages/Aportes';
import Decide from './pages/Decide';
import { HashRouter, MemoryRouter, Navigate, Route, Routes } from 'react-router-dom';

/** En el artefacto publicado (modo 'artifact') la URL no admite rutas con #/, así que se navega en memoria. */
const Router = import.meta.env.MODE === 'artifact' ? MemoryRouter : HashRouter;
import { Layout } from './components/Layout';
import Inicio from './pages/Inicio';
import Ruta from './pages/Ruta';
import NivelDetalle from './pages/NivelDetalle';
import Precio from './pages/Precio';
import Equilibrio from './pages/Equilibrio';
import Flujo from './pages/Flujo';
import Roi from './pages/Roi';
import Compras from './pages/Compras';
import { Aprende, LeccionDetalle } from './pages/Aprende';
import Sueldo from './pages/Sueldo';
import Perfil from './pages/Perfil';
import { ErrorBoundary } from './components/ErrorBoundary';
import Tributario from './pages/Tributario';
import { perfilCompleto, usePerfil } from './hooks/usePerfil';

/** Entrada: sin perfil, onboarding (diagnóstico); con perfil, la Ruta. */
function Entrada() {
  const [perfil] = usePerfil();
  return <Navigate to={perfilCompleto(perfil) || import.meta.env.MODE === 'artifact' ? '/ruta' : '/diagnostico'} replace />;
}

export default function App() {
  return (
    <ErrorBoundary>
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Entrada />} />
          <Route path="ruta" element={<Ruta />} />
          <Route path="ruta/:ruta/:id" element={<NivelDetalle />} />
          <Route path="ruta/:id" element={<NivelDetalle />} />
          <Route path="sueldo" element={<Sueldo />} />
          <Route path="perfil" element={<Perfil />} />
          <Route path="agenda" element={<Agenda />} />
          <Route path="credito" element={<Credito />} />
          <Route path="diagnostico" element={<Inicio />} />
          <Route path="precio" element={<Precio />} />
          <Route path="equilibrio" element={<Equilibrio />} />
          <Route path="flujo" element={<Flujo />} />
          <Route path="roi" element={<Roi />} />
          <Route path="compras" element={<Compras />} />
          <Route path="aprende" element={<Aprende />} />
          <Route path="aprende/:id" element={<LeccionDetalle />} />
          <Route path="tributario" element={<Tributario />} />
          <Route path="aportes" element={<Aportes />} />
          <Route path="decide" element={<Decide />} />
          <Route path="*" element={<Entrada />} />
        </Route>
      </Routes>
    </Router>
    </ErrorBoundary>
  );
}
