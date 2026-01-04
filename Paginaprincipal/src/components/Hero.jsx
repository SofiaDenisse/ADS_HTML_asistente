import React from 'react';

const Hero = () => {
  return (
    <section className="container mt-5 py-5">
      <div className="row align-items-center">
        {/* Columna de Texto */}
        <div id="inicio" className="col-lg-6 pe-lg-5">
          <span className="badge rounded-pill bg-light text-primary mb-3 px-3 py-2 border border-primary-subtle">
            ● EMPIEZA A EDITAR CODIGO YA !!!
          </span>
          <h1 className="display-3 fw-bold mb-3" style={{ color: '#001d3d' }}>
            Escribe y ejecuta <br />
            <span className="text-primary">codigo en línea.</span>
          </h1>
          <p className="lead text-muted mb-5">
            Optimiza tu aprendizaje con nuestro entorno de ejecución integrado. 
            Escribe código en tiempo real y visualiza tus resultados al instante
          </p>
        </div>

        {/* Columna de Imagen */}
        <div className="col-lg-6 mt-5 mt-lg-0">
          <div className="position-relative">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800" 
              alt="Estudiantes" 
              className="img-fluid rounded-5 shadow-lg"
            />
            {/* Tarjeta flotante de "Inscripciones Abiertas" */}
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;