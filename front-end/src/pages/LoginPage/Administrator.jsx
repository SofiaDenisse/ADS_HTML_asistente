import React from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import 'bootstrap/dist/css/bootstrap.min.css';
import Pregunta from "./Pregunta";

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
        <div className="card mb-4 text-white" style={{ borderRadius: '15px', background: '#343a40' }}>
          <div className="card-body d-flex justify-content-between align-items-center">
            <h4>Bienvenido: <strong>admin</strong></h4>
            <button className="btn text-white" style={{ backgroundColor: '#3a3de6ff' }} onClick={salir}>
              Salir
            </button>
          </div>
        </div>

        {/* CRUD */}
        <Pregunta />

      </div>
    </div>
  );
};

export default AdministratorPage;
