import React from 'react';
import { BrowserRouter as Router, Routes, Route,Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PaginaPrincipal from './PaginaPrincipal';
import Login from './components/Login';
import Register from './components/Register';
//import Administrator from './components/Administrator';
//import Editor from './components/Editor';

function App() {
  return (
    <Router>
      <Routes>
        {/* Ruta de la Landing Page */}
        <Route path="/" element={<PaginaPrincipal />} />
        
        {/* Rutas de autenticación con fondo oscuro */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 2. Ruta para el Panel de Administrador y Usuario (donde redirige el Login exitoso) */}
        {/*<Route path="/administrator" element={<Administrator />} />
        <Route path="/editor" element={<Editor />} />*/}
        <Route path="/editor" element={<h1>Editor Online</h1>} />
        <Route path="/administrator" element={<h1>Administrador</h1>} />

        {/* 3. MANEJO DE ERRORES: Si el usuario escribe una ruta que no existe, 
            lo redirigimos al inicio o al login automáticamente */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </Router>
  );
}

export default App;