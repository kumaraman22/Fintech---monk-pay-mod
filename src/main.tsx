import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/urbanist/400.css'; // regular
import '@fontsource/urbanist/500.css'; // medium
import '@fontsource/urbanist/700.css'; // bold

import './styles/globals.css';


import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
