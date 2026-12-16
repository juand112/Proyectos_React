import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Formulario from "./Lecciones/Formulario/Formulario.jsx";
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Formulario/>
  </StrictMode>,
)
