// src/main.tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import 'primereact/resources/themes/lara-light-blue/theme.css' // PrimeReact theme
import 'primereact/resources/primereact.min.css' // PrimeReact core CSS
import 'primeicons/primeicons.css' // PrimeReact icons

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)