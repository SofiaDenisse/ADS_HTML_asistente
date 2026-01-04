import React from 'react';
import { Link } from 'react-router-dom'; // Importante para la navegación SPA
import SitemakIcon from './SitemarkIcon';

const Navbar = () => {
  return (
    <div className="sticky-top w-100 d-flex justify-content-center pt-3 z-3">
      <nav 
        className="navbar navbar-expand-lg shadow-sm rounded-pill px-4" 
        style={{ width: '90%', maxWidth: '1200px', transition: 'all 0.3s' }}
      >
        <div className="container-fluid">
          {/* Logo - Usa Link para volver al inicio */}
          <Link className="navbar-brand d-flex align-items-center" to="/">
            <SitemakIcon />
            <span className="fw-bold fs-6">Super <span className="text-primary">CODE</span></span>
          </Link>

          <div className="collapse navbar-collapse justify-content-center">
            <ul className="navbar-nav gap-2">
              <li className="nav-item">
                {/* Los anclajes internos (#) funcionan mejor con etiquetas <a> normales si están en la misma página */}
                <a className="nav-link active fw-semibold bg-light rounded-pill px-3 py-1" href="/#inicio" style={{fontSize: '0.9rem'}}>Inicio</a>
              </li>
              <li className="nav-item">
                <a className="nav-link px-3 py-1" href="/#quienes-somos" style={{fontSize: '0.9rem'}}>Conocenos</a>
              </li>
              <li className="nav-item">
                <a className="nav-link px-3 py-1" href="/#multimedia" style={{fontSize: '0.9rem'}}>Multimedia</a>
              </li>
            </ul>
          </div>

          <div className="d-flex justify-content-center align-items-center gap-3">
            {/* Cambiamos <button> por <Link> y aplicamos las clases de Bootstrap */}
            <Link 
              to="/login" 
              className="btn btn-outline-primary rounded-pill px-4 py-2 d-flex align-items-center justify-content-center text-decoration-none"
              style={{ fontSize: '0.9rem' }}
            >
              Iniciar sesión
            </Link>

            <Link 
              to="/register" 
              className="btn btn-primary rounded-pill px-4 py-2 d-flex align-items-center justify-content-center text-decoration-none text-white"
              style={{ fontSize: '0.9rem' }}
            >
              Registrarse
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;