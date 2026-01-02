import React from "react";
import { Navigate } from "react-router-dom";
import biblio from "./images/imgHTML.jpg";
import 'bootstrap/dist/css/bootstrap.min.css';
import Swal from 'sweetalert2';

class Login extends React.Component {
  constructor() {
    super();
    this.state = {
      user: '',
      password: '',
      condition: false,
      tipousuario: '',
      isLoading: false,
      goError: false
    };
  }

  handleChange = (event) => {
    this.setState({
      [event.target.id]: event.target.value
    });
  }

  validar = () => {
    // NO activar error aquí
    this.setState({ isLoading: true, goError: false });

    fetch(`http://localhost:8080/HTML_asistente/Login?User=${this.state.user}&password=${this.state.password}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Error de red');
        }
        return response.json();
      })
      .then(usuario => {

        // Usuario válido
        if (usuario.status === "yes" && usuario.tipo === "administrador") {

          Swal.fire({
            icon: 'success',
            title: 'Bienvenido Admin',
            timer: 1500,
            showConfirmButton: false
          });

          this.setState({
            condition: true,
            tipousuario: 'administrador',
            isLoading: false,
            goError: false
          });

        } 
        // Usuario inválido
        else {

          this.setState({
            user: '',
            password: '',
            isLoading: false,
            goError: true
          });

        }
      })
      .catch(() => {
        Swal.fire({
          icon: 'warning',
          title: 'Error de conexión',
          text: 'No se pudo conectar con el servidor'
        });
        this.setState({ isLoading: false });
      });
  }

  render() {
    const { condition, tipousuario, isLoading, goError } = this.state;

    // LOGIN CORRECTO
    if (condition && tipousuario === "administrador") {
      return <Navigate to="/administrator" />;
    }

    // LOGIN INCORRECTO
    if (goError) {
      return <Navigate to="/login-error" />;
    }

    const backgroundStyle = {
      backgroundImage: `url(${biblio})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      borderTopLeftRadius: '15px',
      borderBottomLeftRadius: '15px',
    };

    return (
      <div className="d-flex justify-content-center align-items-center w-100 bg-light min-vh-100">
        <div
          className="card"
          style={{
            maxWidth: '850px',
            width: '90%',
            borderRadius: '15px',
            boxShadow: '0 15px 40px rgba(0, 0, 0, 0.6)'
          }}
        >
          <div className="row g-0">

            <div
              className="col-md-5 d-none d-md-block"
              style={backgroundStyle}
            ></div>

            <div
              className="col-md-7 p-5 text-white"
              style={{
                background: '#343a40',
                borderTopRightRadius: '15px',
                borderBottomRightRadius: '15px'
              }}
            >
              <h2 className="mb-4">Login</h2>
              <p className="lead mb-4">Ingresa a tu cuenta</p>

              <div className="mb-3">
                <label className="form-label">Usuario</label>
                <input
                  type="text"
                  id="user"
                  className="form-control"
                  value={this.state.user}
                  onChange={this.handleChange}
                  disabled={isLoading}
                />
              </div>

              <div className="mb-4">
                <label className="form-label">Contraseña</label>
                <input
                  type="password"
                  id="password"
                  className="form-control"
                  value={this.state.password}
                  onChange={this.handleChange}
                  disabled={isLoading}
                />
              </div>

              <button
                className="btn w-100 text-white"
                onClick={this.validar}
                disabled={isLoading}
                style={{
                  backgroundColor: '#3a3de6ff',
                  borderColor: '#3a3de6ff',
                  fontWeight: '600',
                  letterSpacing: '0.5px'
                }}
              >
                {isLoading ? "Validando..." : "Iniciar Sesión"}
              </button>

            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default Login;
