import React from "react";
import { Navigate, Link } from "react-router-dom";
import Swal from 'sweetalert2';
import logoImg from '../images/supercode-logo.png';
import loginSideImg from '../images/imgHTML.jpg';
import Navbar from "./Navbar";

class Login extends React.Component {
  constructor() {
    super();
    this.state = {
      user: '',
      password: '',
      showPassword: false,
      condition: false,
      tipousuario: '',
      isLoading: false
      // Eliminamos goError ya que usaremos alertas
    };
  }

  handleChange = (event) => {
    this.setState({ [event.target.id]: event.target.value });
  }

  togglePasswordVisibility = () => {
    this.setState({ showPassword: !this.state.showPassword });
  }

  validar = (e) => { //cambie el validar completo
    e.preventDefault();
    this.setState({ isLoading: true });

    fetch(`http://localhost:8081/HTML_asistente/Login?User=${this.state.user}&password=${this.state.password}`)
      .then(res => res.json())
      .then(usuario => {

        if (usuario.status === "yes") {

          if (usuario.tipo === "administrador") {
            Swal.fire("Bienvenido Admin", "", "success");
            this.setState({ condition: true, tipousuario: 'administrador' });
          } else {
            Swal.fire("Bienvenido", "", "success");
            this.setState({ condition: true, tipousuario: 'usuario' });
          }

        } else if (usuario.status === "no") {

          Swal.fire("Error", "Credenciales incorrectas", "error");
          this.setState({ isLoading: false, user: '', password: '' });

        } else {

          Swal.fire("Error", usuario.message || "Error interno del servidor", "error");
          this.setState({ isLoading: false });
        }
      })
      .catch(() => {
        Swal.fire("Error", "Error de conexión con el servidor", "error");
        this.setState({ isLoading: false });
      });
  }

  render() {
    const { condition, tipousuario, isLoading, showPassword } = this.state;
    //cambio del if
    if (condition && tipousuario === "administrador")
      return <Navigate to="/administrator" />;

    if (condition && tipousuario === "usuario")
      return <Navigate to="/editor" />;

    return (
      <>
        {/* NAVBAR ARRIBA */}
        <Navbar />
      <div className="login-page d-flex align-items-center justify-content-center min-vh-100 px-3">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-10 col-lg-8 col-xl-7">
              <div className="card login-card border-0 shadow-lg rounded-4 overflow-hidden">
                <div className="row g-0">

                  {/* Columna de Imagen */}
                  <div className="col-md-5 d-none d-md-block">
                    <img
                      src={loginSideImg}
                      alt="Login"
                      className="w-100 h-100"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>

                  {/* Columna de Formulario */}
                  <div className="col-md-7 p-4 p-lg-5 text-white" style={{ backgroundColor: '#343a40' }}>
                    <div className="text-center mb-4">
                      {/* Agregamos tu logo aquí si lo deseas */}
                      <img src={logoImg} alt="Logo" style={{ height: '40px' }} className="mb-2" />
                      <h3 className="fw-bold m-0">Login</h3>
                      <p className="small opacity-75">Ingresa a tu cuenta</p>
                    </div>

                    <form onSubmit={this.validar}>
                      <div className="mb-3">
                        <label className="form-label small fw-bold mb-1">Usuario</label>
                        <input
                          type="text"
                          id="user"
                          className="form-control form-control-sm py-2"
                          value={this.state.user}
                          onChange={this.handleChange}
                          required
                          disabled={isLoading}
                        />
                      </div>

                      <div className="mb-4">
                        <label className="form-label small fw-bold mb-1">Contraseña</label>
                        <div className="input-group">
                          <input
                            type={showPassword ? "text" : "password"}
                            id="password"
                            className="form-control form-control-sm py-2 border-end-0"
                            value={this.state.password}
                            onChange={this.handleChange}
                            required
                            disabled={isLoading}
                          />
                          <span
                            className="input-group-text bg-white border-start-0 py-0"
                            style={{ cursor: 'pointer' }}
                            onClick={this.togglePasswordVisibility}
                          >
                            <i className={`bi bi-eye${showPassword ? '-slash' : ''} text-dark`}></i>
                          </span>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="btn btn-primary w-100 py-2 fw-bold"
                        disabled={isLoading}
                        style={{ backgroundColor: '#3a3de6', border: 'none' }}
                      >
                        {isLoading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2"></span>
                            Cargando...
                          </>
                        ) : "Iniciar Sesión"}
                      </button>

                      <div className="text-center mt-3">
                        <p className="x-small opacity-75 mb-0">
                          ¿No tienes cuenta? <Link to="/register" className="text-info fw-bold text-decoration-none">Regístrate</Link>
                        </p>
                      </div>
                    </form>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </>
    );
  }
}

export default Login;