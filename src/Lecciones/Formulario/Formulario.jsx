import { useState } from "react";
import "./formulario.estilo.css";

export default function Formulario() {
    const [datos, setDatos] = useState({
        nombre: "",
        correo: "",
        clave: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setDatos((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Datos enviados:", datos);
    };

    return (
        <form className="formulario" onSubmit={handleSubmit}>
        <h2 className="formulario__titulo">Registro</h2>

        <div className="formulario__grupo">
            <label className="formulario__label" htmlFor="nombre">
            Nombre
            </label>
            <input
            className="formulario__input"
            type="text"
            id="nombre"
            name="nombre"
            placeholder="Tu nombre"
            value={datos.nombre}
            onChange={handleChange}
            required
            />
        </div>

        <div className="formulario__grupo">
            <label className="formulario__label" htmlFor="correo">
            Correo
            </label>
            <input
            className="formulario__input"
            type="email"
            id="correo"
            name="correo"
            placeholder="tu@correo.com"
            value={datos.correo}
            onChange={handleChange}
            required
            />
        </div>

        <div className="formulario__grupo">
            <label className="formulario__label" htmlFor="clave">
            Clave
            </label>
            <input
            className="formulario__input"
            type="password"
            id="clave"
            name="clave"
            placeholder="••••••••"
            value={datos.clave}
            onChange={handleChange}
            minLength={6}
            required
            />
        </div>

        <button className="formulario__boton" type="submit">
            Enviar
        </button>
        </form>
    );
}
