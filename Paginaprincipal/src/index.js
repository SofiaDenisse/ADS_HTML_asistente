import React from 'react';
import ReactDOM from 'react-dom/client';
// No es necesario importar bootstrap.min.css aquí si ya lo haces mediante @use o @import en main.scss
import './styles/main.scss'; 
import App from './App'; // Importamos el Router maestro en lugar de la página principal

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);