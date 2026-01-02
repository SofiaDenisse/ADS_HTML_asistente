import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import 'bootstrap/dist/css/bootstrap.min.css';

const Pregunta = () => {

    // ===== ESTADOS =====
    const [preguntas, setPreguntas] = useState([]);
    const [texto, setTexto] = useState("");
    const [editId, setEditId] = useState(null);

    // ===== VER (READ) =====
    useEffect(() => {
        cargarPreguntas();
    }, []);

    const cargarPreguntas = () => {
        fetch("http://localhost:8080/HTML_asistente/preguntas")
            .then(res => {
                if (!res.ok) throw new Error("Error al cargar");
                return res.json();
            })
            .then(data => setPreguntas(data))
            .catch(() =>
                Swal.fire("Error", "No se pudieron cargar las preguntas", "error")
            );
    };

    // ===== NUEVA / EDITAR (CREATE / UPDATE) =====
    const guardarPregunta = () => {

        if (texto.trim() === "") {
            Swal.fire("Atención", "La pregunta no puede estar vacía", "warning");
            return;
        }

        const url = editId
            ? `http://localhost:8080/HTML_asistente/preguntas/${editId}`
            : "http://localhost:8080/HTML_asistente/preguntas";

        const metodo = editId ? "PUT" : "POST";

        fetch(url, {
            method: metodo,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ texto })
        })
            .then(res => {
                if (!res.ok) throw new Error("Error al guardar");
                return res.json();
            })
            .then(() => {
                Swal.fire(
                    "Éxito",
                    editId ? "Pregunta actualizada correctamente" : "Pregunta registrada correctamente",
                    "success"
                );
                setTexto("");
                setEditId(null);
                cargarPreguntas();
            })
            .catch(() =>
                Swal.fire("Error", "No se pudo guardar la pregunta", "error")
            );
    };

    // ===== EDITAR =====
    const editar = (pregunta) => {
        setTexto(pregunta.texto);
        setEditId(pregunta.id);
    };

    // ===== ELIMINAR (DELETE) =====
    const eliminar = (id) => {
        Swal.fire({
            title: "¿Eliminar pregunta?",
            text: "Esta acción no se puede deshacer",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Eliminar",
            cancelButtonText: "Cancelar"
        }).then(result => {
            if (result.isConfirmed) {
                fetch(`http://localhost:8080/HTML_asistente/preguntas/${id}`, {
                    method: "DELETE"
                })
                    .then(res => {
                        if (!res.ok) throw new Error("Error al eliminar");
                        return res.json();
                    })
                    .then(() => {
                        Swal.fire("Eliminada", "La pregunta fue eliminada", "success");
                        cargarPreguntas();
                    })
                    .catch(() =>
                        Swal.fire("Error", "No se pudo eliminar la pregunta", "error")
                    );
            }
        });
    };

    // ===== INTERFAZ =====
    return (
        <div className="container mt-4">
            <div className="card p-4 shadow">

                <h4 className="mb-4">Gestión de Preguntas</h4>

                <div className="mb-3">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Escribe la pregunta"
                        value={texto}
                        onChange={(e) => setTexto(e.target.value)}
                    />
                </div>

                <button
                    className={`btn ${editId ? "btn-warning" : "btn-primary"} mb-4`}
                    onClick={guardarPregunta}
                >
                    {editId ? "Actualizar Pregunta" : "Nueva Pregunta"}
                </button>

                <table className="table table-striped table-bordered">
                    <thead className="table-dark">
                        <tr>
                            <th style={{ width: "10%" }}>ID</th>
                            <th>Pregunta</th>
                            <th style={{ width: "25%" }}>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {preguntas.length === 0 ? (
                            <tr>
                                <td colSpan="2" className="text-center">
                                    No hay preguntas registradas
                                </td>
                            </tr>
                        ) : (
                            preguntas.map((p, index) => (
                                <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td>{p.pregunta}</td>
                                </tr>
                            ))
                        )}
                    </tbody>

                </table>

            </div>
        </div>
    );
};

export default Pregunta;
