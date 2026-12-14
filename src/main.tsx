import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './brand/tokens.css'
import './brand/niveles.css'
import './brand/entorno.css'
import './index.css'
import './visual/visual.css'
import './brand/escritorio.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
