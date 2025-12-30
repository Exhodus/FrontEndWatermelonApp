import {Link, useNavigate, useParams} from "react-router-dom";
import {useEffect, useState} from "react";

type material = {
    _materialName: string,
    _materialTipe: string,
    _color: string
}


type patron = {
    id: number;
    name: string;
    description: string;
    difficulty: string;
    estimatedTime: number;
    materials: material[];
    pasos: Record<string, string>;
    images: File[]
}

export default function PatronPage() {
    const {id} = useParams();
    const navigate = useNavigate();
    const [patron, setPatron] = useState<patron>();
    const [activeTab, setActiveTab] = useState<"descripcion" | "materiales" | "pasos">("descripcion");

    useEffect(() => {
        if (!id) return;
        fetch(`http://localhost:8080/patrons/${id}`)
            .then((res) => res.json())
            .then((data) => setPatron(data))
            .catch((err) => console.error(err));
    }, [id]);

    return (
        <div id="Menu">
            <header className="patronHeader">
                
                <Link to={"/"}>
                    <h1
                        onClick={() => navigate("/")}
                        className="textOutline patronLogo"
                    >
                        Watermelon App
                    </h1>
                </Link>
            </header>
            <main className="patronContainer cardPatron">
                <div id="tituloPatron">
                    {patron?.name === "nena" ? <img src={"/public/nena.gif"} alt={"nena"} /> : <img src={"/public/cat.gif"} alt={"gordo"}/>}
                    <h2 className="patronTitle">{patron?.name}</h2>
                </div>
                <div className="tabsContainer">
                    <button
                        className={
                            activeTab === "descripcion"
                                ? "tabButton tabActive"
                                : "tabButton"
                        }
                        onClick={() => setActiveTab("descripcion")}
                    >
                        Descripción
                    </button>
                    <button
                        className={
                            activeTab === "materiales"
                                ? "tabButton tabActive"
                                : "tabButton"
                        }
                        onClick={() => setActiveTab("materiales")}
                    >
                        Materiales
                    </button>
                    <button
                        className={
                            activeTab === "pasos"
                                ? "tabButton tabActive"
                                : "tabButton"
                        }
                        onClick={() => setActiveTab("pasos")}
                    >
                        Pasos
                    </button>
                </div>
                <div className="tabContent cardInner">
                    {activeTab === "descripcion" && (
                        <div className="descripcionTab">
                            <p>{patron?.description}</p>
                            <p><span className="pill pillDifficulty">Dificultad:</span> {patron?.difficulty}</p>
                            <p><span className="pill pillTime">Tiempo estimado:</span> {patron?.estimatedTime} min</p>
                        </div>
                    )}

                    {activeTab === "materiales" && (
                        <ul className="listaMateriales">
                            {patron?.materials?.map((m, idx) => (
                                <li key={idx}>
                                    {m._materialName} - {m._color}
                                </li>
                            ))}
                        </ul>
                    )}

                    {activeTab === "pasos" && (
                        <ol className="listaPasos">
                            {patron?.pasos &&
                                Object.entries(patron.pasos).map(([num, instruction]) => (
                                    <li key={num}>
                                         {instruction}
                                    </li>
                                ))
                            }
                        </ol>
                    )}
                </div>
            </main>
        </div>
    );
}

