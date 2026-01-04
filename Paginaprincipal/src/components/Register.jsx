import React from 'react';
import { Link } from 'react-router-dom';
import logoImg from '../images/supercode-logo.png';
import ManoGif from '../images/mano.gif';
import Swal from 'sweetalert2';
import Navbar from './Navbar';

const Register = () => {
    const handleSubmit = (e) => {
        e.preventDefault();

        Swal.fire({
            title: '¿Confirmar registro?',
            text: '¿Deseas crear tu cuenta con estos datos?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Sí, registrarme',
            cancelButtonText: 'Cancelar',
            confirmButtonColor: '#3a3de6',
            cancelButtonColor: '#6c757d',
            background: '#343a40',
            color: '#fff'
        }).then((result) => {

            if (result.isConfirmed) {

                const data = new URLSearchParams();
                data.append("username", e.target.username.value);
                data.append("email", e.target.email.value);
                data.append("password", e.target.password.value);

                fetch("http://localhost:8081/HTML_asistente/Register", {
                    method: "POST",
                    body: data
                })
                    .then(res => res.json())
                    .then(res => {
                        if (res.status === "ok") {

                            Swal.fire({
                                icon: 'success',
                                title: 'Registro exitoso',
                                text: 'Ahora puedes iniciar sesión',
                                background: '#343a40',
                                color: '#fff'
                            });

                            e.target.reset();

                        } else if (res.status === "duplicate") {

                            Swal.fire({
                                icon: 'warning',
                                title: 'Usuario ya registrado',
                                text: 'El nombre de usuario o correo ya existe',
                                background: '#343a40',
                                color: '#fff'
                            });

                        } else {

                            Swal.fire({
                                icon: 'error',
                                title: 'Error',
                                text: 'No se pudo registrar',
                                background: '#343a40',
                                color: '#fff'
                            });
                        }
                    })
                    .catch(() => {
                        Swal.fire({
                            icon: 'error',
                            title: 'Error del servidor',
                            text: 'No se pudo conectar con el servidor',
                            confirmButtonColor: '#3a3de6',
                            background: '#343a40',
                            color: '#fff'
                        });
                    });
            }
        });
    };

    
    return (
        <>
        {/* NAVBAR ARRIBA */}
        <Navbar />
        <div className="register-page d-flex align-items-center justify-content-center min-vh-100">
            <div className="container">
                <div className="row justify-content-center">
                    {/* Ajustamos el tamaño para que sea similar al login compacto */}
                    <div className="col-md-6 col-lg-5 col-xl-4">
                        <div className="card register-card border-0 shadow-lg rounded-4 overflow-hidden">
                            {/* Aplicamos la clase .form-section que ya tiene el fondo oscuro #343a40 */}
                            <div className="form-section p-4 p-lg-5 text-center text-white">

                                <img
                                    src={ManoGif}
                                    alt="Animación SuperCODE"
                                    className="mb-3 rounded-circle shadow-sm" // Añadimos rounded-circle
                                    style={{
                                        height: '80px',
                                        width: '80px',      // Definimos ancho igual al alto para el círculo
                                        objectFit: 'cover', // Asegura que la imagen llene el círculo sin deformarse
                                        border: '2px solid rgba(255,255,255,0.2)' // Opcional: un borde sutil
                                    }}
                                />
                                <h2 className="fw-bold mb-2">Crear Cuenta</h2>
                                <p className="text-light opacity-75 small mb-4">Únete a la comunidad de SuperCODE</p>

                                <form onSubmit={handleSubmit}>
                                    <div className="form-floating mb-3 text-dark">
                                        <input name="username" type="text" className="form-control" id="name" placeholder="Nombre de usuario" required />
                                        <label htmlFor="name">Nombre completo</label>
                                    </div>

                                    <div className="form-floating mb-3 text-dark">
                                        <input name="email" type="email" className="form-control" id="email" placeholder="Email" required />
                                        <label htmlFor="email">Correo electrónico</label>
                                    </div>

                                    <div className="form-floating mb-4 text-dark">
                                        <input name="password" type="password" className="form-control" id="pass" placeholder="Password" required />
                                        <label htmlFor="pass">Contraseña</label>
                                    </div>

                                    <button type="submit" className="btn btn-primary w-100 py-3 rounded-pill fw-bold mb-3 shadow-sm">
                                        Registrarse
                                    </button>

                                    <p className="small opacity-75 mb-0">
                                        ¿Ya tienes cuenta? <Link to="/login" className="text-info fw-bold text-decoration-none">Inicia Sesión</Link>
                                    </p>
                                </form>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
};

export default Register;