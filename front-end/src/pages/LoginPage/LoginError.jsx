import React from "react";
import { useNavigate } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

const LoginError = () => {
  const navigate = useNavigate();

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div
        className="card text-white"
        style={{
          maxWidth: '480px',
          width: '90%',
          borderRadius: '18px',
          background: '#343a40',
          boxShadow: '0 18px 45px rgba(0, 0, 0, 0.65)'
        }}
      >
        <div className="card-body p-5 text-center">

          {/* Ícono neutro */}
          <div
            className="mx-auto mb-4 d-flex align-items-center justify-content-center"
            style={{
              width: '70px',
              height: '70px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255,255,255,0.08)'
            }}
          >
            <span style={{ fontSize: '2rem', opacity: 0.8 }}>⚠</span>
          </div>

          <h3 className="mb-3 fw-semibold">
            Acceso no autorizado
          </h3>

          <p className="mb-4 text-light" style={{ opacity: 0.9 }}>
            El usuario <strong>no está registrado</strong> en la aplicación web.
          </p>

          <button
            className="btn w-100 text-white"
            style={{
              backgroundColor: '#3a3de6ff',
              borderColor: '#3a3de6ff',
              fontWeight: '600',
              letterSpacing: '0.6px',
              padding: '12px'
            }}
            onClick={() => navigate('/')}
          >
            Regresar al Login
          </button>

        </div>
      </div>
    </div>
  );
};

export default LoginError;
