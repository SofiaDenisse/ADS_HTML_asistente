import React from 'react';
import logoImg from '../images/supercode-logo1.png';

const Footer = () => {
    return (
        <footer className="footer-dark-gradient py-5 mt-5">
            <div className="container-fluid px-0"> {/* Eliminamos px para que el fondo sea total */}
                <div className="row g-0 align-items-start">

                    {/* Columna 1: Branding - Añadimos ps-lg-5 para mover a la derecha */}
                    <div className="col-lg-4 col-md-12 ps-lg-5 mb-4 mb-lg-0">
                        <div className="d-flex align-items-center mb-3">
                            <div className="footer-logo-container me-3">
                                <img src={logoImg} alt="SuperCODE" className="footer-logo-lg" />
                            </div>
                            <h2 className="fw-bold text-white mb-0">SuperCODE</h2>
                        </div>
                        <p className="text-light opacity-50 small pe-lg-5 ps-lg-2">
                            Plataforma educativa para la gestión y aprendizaje de <br />
                            desarrollo web. Simplificando el código para la <br />
                            próxima generación.
                        </p>
                    </div>

                    {/* Columna 2: Plataforma */}
                    <div className="col-lg-3 col-md-6 text-lg-center">
                        <h5 className="fw-bold text-white mb-4">Plataforma</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2"><a href="#" className="text-decoration-none text-light opacity-75 footer-link">Explorar Editor</a></li>
                            <li className="mb-2"><a href="#" className="text-decoration-none text-light opacity-75 footer-link">Iniciar Sesión</a></li>
                        </ul>
                    </div>

                    {/* Columna 3: Créditos */}
                    <div className="col-lg-4 col-md-6 pe-lg-5">
                        <h5 className="fw-bold text-white mb-4">Créditos</h5>
                        <div className="credit-box p-4 rounded-4">
                            <span className="text-light opacity-50 small">Desarrollado por:</span>
                            <h4 className="text-info fw-bold mt-1 fs-5"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-stars" viewBox="0 0 16 16">
                                <path d="M7.657 6.247c.11-.33.576-.33.686 0l.645 1.937a2.89 2.89 0 0 0 1.829 1.828l1.936.645c.33.11.33.576 0 .686l-1.937.645a2.89 2.89 0 0 0-1.828 1.829l-.645 1.936a.361.361 0 0 1-.686 0l-.645-1.937a2.89 2.89 0 0 0-1.828-1.828l-1.937-.645a.361.361 0 0 1 0-.686l1.937-.645a2.89 2.89 0 0 0 1.828-1.828zM3.794 1.148a.217.217 0 0 1 .412 0l.387 1.162c.173.518.579.924 1.097 1.097l1.162.387a.217.217 0 0 1 0 .412l-1.162.387A1.73 1.73 0 0 0 4.593 5.69l-.387 1.162a.217.217 0 0 1-.412 0L3.407 5.69A1.73 1.73 0 0 0 2.31 4.593l-1.162-.387a.217.217 0 0 1 0-.412l1.162-.387A1.73 1.73 0 0 0 3.407 2.31zM10.863.099a.145.145 0 0 1 .274 0l.258.774c.115.346.386.617.732.732l.774.258a.145.145 0 0 1 0 .274l-.774.258a1.16 1.16 0 0 0-.732.732l-.258.774a.145.145 0 0 1-.274 0l-.258-.774a1.16 1.16 0 0 0-.732-.732L9.1 2.137a.145.145 0 0 1 0-.274l.774-.258c.346-.115.617-.386.732-.732z" />
                            </svg> Nájera García Sofía Denisse</h4>
                            <h4 className="text-info fw-bold mt-1 fs-5"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-stars" viewBox="0 0 16 16">
                                <path d="M7.657 6.247c.11-.33.576-.33.686 0l.645 1.937a2.89 2.89 0 0 0 1.829 1.828l1.936.645c.33.11.33.576 0 .686l-1.937.645a2.89 2.89 0 0 0-1.828 1.829l-.645 1.936a.361.361 0 0 1-.686 0l-.645-1.937a2.89 2.89 0 0 0-1.828-1.828l-1.937-.645a.361.361 0 0 1 0-.686l1.937-.645a2.89 2.89 0 0 0 1.828-1.828zM3.794 1.148a.217.217 0 0 1 .412 0l.387 1.162c.173.518.579.924 1.097 1.097l1.162.387a.217.217 0 0 1 0 .412l-1.162.387A1.73 1.73 0 0 0 4.593 5.69l-.387 1.162a.217.217 0 0 1-.412 0L3.407 5.69A1.73 1.73 0 0 0 2.31 4.593l-1.162-.387a.217.217 0 0 1 0-.412l1.162-.387A1.73 1.73 0 0 0 3.407 2.31zM10.863.099a.145.145 0 0 1 .274 0l.258.774c.115.346.386.617.732.732l.774.258a.145.145 0 0 1 0 .274l-.774.258a1.16 1.16 0 0 0-.732.732l-.258.774a.145.145 0 0 1-.274 0l-.258-.774a1.16 1.16 0 0 0-.732-.732L9.1 2.137a.145.145 0 0 1 0-.274l.774-.258c.346-.115.617-.386.732-.732z" />
                            </svg> Soto Perez Osman</h4>
                            <h4 className="text-info fw-bold mt-1 fs-5"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-stars" viewBox="0 0 16 16">
                                <path d="M7.657 6.247c.11-.33.576-.33.686 0l.645 1.937a2.89 2.89 0 0 0 1.829 1.828l1.936.645c.33.11.33.576 0 .686l-1.937.645a2.89 2.89 0 0 0-1.828 1.829l-.645 1.936a.361.361 0 0 1-.686 0l-.645-1.937a2.89 2.89 0 0 0-1.828-1.828l-1.937-.645a.361.361 0 0 1 0-.686l1.937-.645a2.89 2.89 0 0 0 1.828-1.828zM3.794 1.148a.217.217 0 0 1 .412 0l.387 1.162c.173.518.579.924 1.097 1.097l1.162.387a.217.217 0 0 1 0 .412l-1.162.387A1.73 1.73 0 0 0 4.593 5.69l-.387 1.162a.217.217 0 0 1-.412 0L3.407 5.69A1.73 1.73 0 0 0 2.31 4.593l-1.162-.387a.217.217 0 0 1 0-.412l1.162-.387A1.73 1.73 0 0 0 3.407 2.31zM10.863.099a.145.145 0 0 1 .274 0l.258.774c.115.346.386.617.732.732l.774.258a.145.145 0 0 1 0 .274l-.774.258a1.16 1.16 0 0 0-.732.732l-.258.774a.145.145 0 0 1-.274 0l-.258-.774a1.16 1.16 0 0 0-.732-.732L9.1 2.137a.145.145 0 0 1 0-.274l.774-.258c.346-.115.617-.386.732-.732z" />
                            </svg> Torrez Gomez Kendra Lizeth</h4>
                            <p className="text-light opacity-50 small mb-0">ISC - ESCOM IPN</p>
                        </div>
                    </div>

                </div>

                <hr className="my-5 border-secondary opacity-25" />

                <div className="text-center text-light opacity-50 small pb-3">
                    <p className="mb-0">© 2026 Instituto Politécnico Nacional. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;