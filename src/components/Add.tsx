import "../App.css";
import * as React from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Add() {
    const navigate = useNavigate();

    const [hilo, setHilo] = useState(true);

    // Material actual del formulario "Materiales"
    const [material, setMaterial] = useState({
        nombre: "",
        tipo: "0",
        color: ""
    });

    // Lista de materiales acumulados
    const [materiales, setMateriales] = useState<typeof material[]>([]);

    // Datos generales del patrón
    const [formData, setFormData] = useState({
        nombre: "",
        descripcion: "",
        dificultad: 0,
        tiempo: 0
    });

    // Select de tipo de material
    function handleOption(e: React.ChangeEvent<HTMLSelectElement>) {
        const value = e.target.value;
        setMaterial(prev => ({ ...prev, tipo: value }));
        setHilo(value === "0");
    }

    // Inputs del formulario general (nombre, descripción, dificultad, tiempo)
    function handleInputChangeForm(
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]:
                name === "dificultad" || name === "tiempo" ? Number(value) : value
        }));
    }

    // Inputs del bloque Materiales (nombre material, color)
    function handleInputChangeMaterial(
        e: React.ChangeEvent<HTMLInputElement>
    ) {
        const { name, value } = e.target;
        setMaterial(prev => ({ ...prev, [name]: value }));
    }

    // Añadir material actual al array de materiales
    function addMaterial() {
        if (!material.nombre.trim()) return;
        setMateriales(prev => [...prev, material]); // crear nuevo array, no usar push
        setMaterial({ nombre: "", tipo: "0", color: "" });
        setHilo(true);
    }

    // Enviar todo al backend
    function handleSubmit() {
        const payload = {
            nombre: formData.nombre,
            descripcion: formData.descripcion,
            dificultad: Number(formData.dificultad),
            tiempoEstimadoHoras: Number(formData.tiempo),
            materiales
        };

        console.table(payload);

        axios
            .post("http://localhost:8080/patrons/create", payload, {
                headers: {
                    "Content-Type": "application/json"
                }
            })
            .then(() => {
                navigate("/");
            })
            .catch((err) => {
                console.error(err);
                alert("Error al guardar");
            });
    }

    return (
        <div className="pageAdd">
            <Link to={"/"}>
                <Link to={"/"}>
                    <h1
                        onClick={() => navigate("/")}
                        className="textOutline patronLogo"
                    >
                        Watermelon App
                    </h1>
                </Link>
            </Link>

            <div className="containerHome pageAddContent">
                {/* INFO GENERAL */}
                <div className="cardSection">
                    <h2 className="sectionTitle">Info</h2>
                    <div className="formulario">
                        <div className="formColumn">
                            {/* Nombre patrón */}
                            <div className="InputsBasicos">
                                <label>Nombre</label>
                                <input
                                    className="inputSolo inputText"
                                    name="nombre"
                                    type="text"
                                    onChange={handleInputChangeForm}
                                />
                            </div>

                            {/* Descripción */}
                            <div className="InputsBasicos">
                                <label htmlFor="description">Descripción</label>
                                <textarea
                                    className="inputSolo textareaDescripcion"
                                    onChange={handleInputChangeForm}
                                    name="descripcion"
                                    id="description"
                                    cols={30}
                                    rows={10}
                                />
                            </div>
                        </div>

                        <div className="formColumn">
                            {/* Dificultad */}
                            <div className="InputsBasicos">
                                <label htmlFor="diff">Dificultad</label>
                                <select
                                    onChange={handleInputChangeForm}
                                    name="dificultad"
                                    id="diff"
                                    defaultValue={0}
                                    className="inputSolo selectDiff"
                                >
                                    <option value={0}>Fácil</option>
                                    <option value={1}>Normal</option>
                                    <option value={2}>Difícil</option>
                                    <option value={3}>
                                        Que la nena no empiece a maullar a las 19:15
                                    </option>
                                </select>
                            </div>

                            {/* Tiempo estimado */}
                            <div className="InputsBasicos">
                                <label>Tiempo Estimado (horas)</label>
                                <input
                                    name="tiempo"
                                    type="number"
                                    onChange={handleInputChangeForm}
                                    className="inputSolo inputNumber"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* MATERIALES */}
                <div className="containerHome cardSection">
                    <div>
                        <h2 className="sectionTitle">Materiales</h2>
                        <div className="materialForm">
                            {/* Nombre del material */}
                            <div className="InputsBasicos">
                                <label>Material</label>
                                <input
                                    className="inputSolo inputText"
                                    name="nombre"
                                    type="text"
                                    value={material.nombre}
                                    onChange={handleInputChangeMaterial}
                                />
                            </div>

                            {/* Tipo */}
                            <div className="InputsBasicos">
                                <label htmlFor="type">Tipo</label>
                                <select
                                    className="inputSolo selectTipoMaterial"
                                    onChange={handleOption}
                                    name="tipo"
                                    id="type"
                                    value={material.tipo}
                                >
                                    <option value="0">Hilo/Lana</option>
                                    <option value="1">Gancho</option>
                                    <option value="2">Accesorio</option>
                                    <option value="3">Clip</option>
                                </select>
                            </div>

                            {/* Color solo si es hilo */}
                            {hilo && (
                                <div className="InputsBasicos">
                                    <label>Color</label>
                                    <input
                                        className="inputSolo inputText"
                                        name="color"
                                        type="text"
                                        value={material.color}
                                        onChange={handleInputChangeMaterial}
                                    />
                                </div>
                            )}
                        </div>

                        <button className="btnSecundario" onClick={addMaterial}>
                            Añadir Material
                        </button>

                        {materiales.length > 0 && (
                            <ul className="listaMateriales">
                                {materiales.map((m, i) => (
                                    <li className="itemMaterial" key={i}>
                                        {m.nombre} - tipo {m.tipo === '0' ? 'Hilo/Lana': (m.tipo === '1' ? 'Gancho': (m.tipo === '2' ? 'Accesorio' : 'Clip'))}
                                        {m.color && ` - color ${m.color}`}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>

            {/* BOTONES */}
            <div className={"BotonesForm botonesAdd"}>
                <button className="btnSecundario" onClick={() => navigate("/")}>Volver</button>
                <button className="btnPrimario" onClick={handleSubmit}>Guardar</button>
            </div>
        </div>
    );
}
