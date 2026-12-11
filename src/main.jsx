import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {Practica} from "./Lecciones/02-Primer-Componente/Practica.jsx" ;
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Practica/>
  </StrictMode>,
)
