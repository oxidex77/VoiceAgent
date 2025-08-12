import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'materialize-css/dist/css/materialize.min.css'
import '@material-design-icons/font/index.css'
import './index.css'
import App from './App.jsx'

// Initialize Materialize components
import M from 'materialize-css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)