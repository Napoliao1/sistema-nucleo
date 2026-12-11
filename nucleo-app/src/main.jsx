import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
import { supabase } from './supabase'
console.log('Supabase conectado:', import.meta.env.VITE_SUPABASE_URL)

