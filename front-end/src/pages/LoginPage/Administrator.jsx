import React from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import 'bootstrap/dist/css/bootstrap.min.css';

const AdministratorPage = () => {
  const navigate = useNavigate();

  const salir = () => {
    Swal.fire({
      title: '¿Desea salir?',
      text: 'Se cerrará la sesión',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Salir',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#3a3de6ff'
    }).then((result) => {
      if (result.isConfirmed) {
        navigate('/');
      }
    });
  };

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container-fluid px-5">

        {/* HEADER */}
        <div
          className="card mb-4 text-white"
          style={{
            borderRadius: '15px',
            background: '#343a40',
            boxShadow: '0 15px 40px rgba(0,0,0,0.6)'
          }}
        >
          <div className="card-body d-flex justify-content-between align-items-center px-4 py-3">
            <h4 className="mb-0">
              Bienvenido: <strong>admin</strong>
            </h4>

            <button
              className="btn text-white"
              style={{
                backgroundColor: '#3a3de6ff',
                borderColor: '#3a3de6ff'
              }}
              onClick={salir}
            >
              Salir
            </button>
          </div>
        </div>

        {/* GESTIÓN */}
        <div
          className="card mb-4"
          style={{
            borderRadius: '15px',
            boxShadow: '0 15px 40px rgba(0,0,0,0.6)'
          }}
        >
          <div className="card-body">
            <h5 className="mb-2">Gestión de Ejercicios</h5>
            <p>Altas, bajas y cambios de ejercicios</p>

            <button
              className="btn text-white"
              style={{
                backgroundColor: '#3a3de6ff',
                borderColor: '#3a3de6ff'
              }}
            >
              Crear nuevo ejercicio
            </button>
          </div>
        </div>

        {/* TABLA EJERCICIOS */}
        <div
          className="card mb-4"
          style={{
            borderRadius: '15px',
            boxShadow: '0 15px 40px rgba(0,0,0,0.6)'
          }}
        >
          <div className="card-body">
            <h5>Ejercicios</h5>

            <table className="table table-striped mt-3">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan="3" className="text-center">
                    No hay ejercicios registrados
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* TABLA USUARIOS */}
        <div
          className="card"
          style={{
            borderRadius: '15px',
            boxShadow: '0 15px 40px rgba(0,0,0,0.6)'
          }}
        >
          <div className="card-body">
            <h5>Usuarios / Acciones</h5>

            <table className="table table-bordered mt-3">
              <thead className="table-secondary">
                <tr>
                  <th>Usuario</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan="2" className="text-center">
                    Sin registros
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdministratorPage;
