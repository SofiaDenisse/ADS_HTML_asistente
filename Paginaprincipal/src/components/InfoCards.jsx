import React from 'react';

const InfoCards = () => {
    const cards = [
        {
            title: "¿Qué es SuperCODE?",
            text: "Es un asistente de código HTML que permite crear, ejecutar y guardar código de una manera organizada y efectiva. Potencia tu aprendizaje con una interfaz intuitiva diseñada para ser amigable con el usuario.",
            image: "https://plus.unsplash.com/premium_photo-1685086785230-2233cf5d8f28?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            icon: "bi-code-slash",
            color: "text-primary"
        },
        {
            title: "Compilación rápida y sencilla",
            text: "Visualiza tus cambios al instante. Nuestro motor de renderizado te permite ver cómo cobra vida tu código, optimizando tu tiempo de desarrollo.",
            image: "https://plus.unsplash.com/premium_photo-1664304160128-ca5a08ac46ce?q=80&w=1153&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            icon: "bi-lightning-charge",
            color: "text-warning"
        },
        {
            title: "Gestión de Proyectos",
            text: "Organiza tus fragmentos de código y accede a ellos desde cualquier dispositivo. La herramienta perfecta para llevar tus prácticas de laboratorio al siguiente nivel.",
            image: "https://plus.unsplash.com/premium_photo-1661384232357-3378425af882?q=80&w=1385&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            icon: "bi-cloud-check",
            color: "text-success"
        }
    ];

    return (
        <div className="container my-5 py-5">
            <h3 id="quienes-somos" className="display-3 fw-bold mb-3" style={{ color: '#001d3d' }}>
                ¿Quienes somos?<br />
            </h3><hr/><br/><br/><br/>
            <div className="row g-4">
                {cards.map((card, index) => (
                    <div className="col-md-4" key={index}>
                        {/* La clase transition-hover dispara la magia del CSS anterior */}
                        <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden transition-hover">
                            <img
                                src={card.image}
                                className="card-img-top"
                                alt={card.title}
                                style={{ height: '200px', objectFit: 'cover' }}
                            />
                            <div className="card-body text-center p-4">
                                <div className={`fs-2 mb-3 ${card.color}`}>
                                    <i className={`bi ${card.icon}`}></i>
                                </div>
                                <h5 className="card-title fw-bold mb-3">{card.title}</h5>
                                <p className="card-text text-muted small">{card.text}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default InfoCards;