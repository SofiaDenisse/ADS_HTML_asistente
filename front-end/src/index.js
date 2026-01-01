import React from 'react';
import { createRoot } from 'react-dom/client';

// 1. Importa Bootstrap (si ya lo instalaste con npm)
// Es la forma más fácil de incluir los estilos globales.
import 'bootstrap/dist/css/bootstrap.min.css';

// 2. Importa el componente principal (lo crearemos en el siguiente paso)
import App from './App'; 

// 3. Monta la aplicación React
const container = document.getElementById('root');
const root = createRoot(container);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);