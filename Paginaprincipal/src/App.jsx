import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar'; // Si no lo usas aquí, puedes quitarlo
import Footer from './components/Footer';
import PaginaPrincipal from './PaginaPrincipal';
import Login from './components/Login';
import Register from './components/Register';
import Editor from './components/Editor';

function App() {
  return (
    // 1. AGREGAMOS BASENAME (Obligatorio para que funcione en NetBeans)
    <Router basename="/HTML_asistente">
      <Routes>
        {/* Ruta de la Landing Page */}
        <Route path="/" element={<PaginaPrincipal />} />
        
        {/* Rutas de autenticación */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 2. CORREGIMOS LA SINTAXIS DEL EDITOR (Faltaban los < />) */}
        <Route path="/editor" element={<Editor />} />
        
        <Route path="/administrator" element={<h1>Administrador</h1>} />

        {/* Manejo de errores */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </Router>
  );
}

export default App;