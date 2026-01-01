import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage'; // Esto usa tu index.js que exporta Login
import AdministratorPage from './pages/LoginPage/Administrator';
import LoginError from './pages/LoginPage/LoginError';

const App = () => {
  return (
    <Router basename="/HTML_asistente">
      {/* Eliminamos d-flex y centrado de aquí para que no afecte a todas las páginas */}
      <div className="min-vh-100 bg-light">
        <Routes>
          {/* LOGIN: Ruta principal */}
          <Route path="/" element={<LoginPage />} />

          {/* ADMINISTRADOR */}
          <Route path="/administrator" element={<AdministratorPage />} />

          {/* ERROR LOGIN */}
          <Route path="/login-error" element={<LoginError />} />

          {/* CATCH-ALL: Si alguien entra a /index.html o cualquier ruta no definida, 
              lo mandamos al login automáticamente sin líneas extra */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;