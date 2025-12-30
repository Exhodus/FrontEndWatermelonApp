import {useEffect, useState} from "react";
import "../App.css";
import {Link, useNavigate} from "react-router-dom";

type patronCard = {
    _id: number
    url: string
    patronName: string
}

function Patrones() {
    const [patterns, setPatterns] = useState<patronCard[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        // todos
        fetch("http://localhost:8080/patrons/user/1")
            .then((res) => res.json())
            .then((data) => {
                setPatterns(data);
            })
            .catch((err) => console.error(err));
    }, []);



    return(
        <div className="containerPatrones">
            <Link to={"/"}>
                <h1 onClick={() => {navigate("/")}} className={"textOutline"}>Watermelon App</h1>
            </Link>
            <hr/>
            <h1 >Patrones</h1>
            <div className="gallery">

                {patterns.map((p) => (

                    <Link to={`/patrones/${p._id}`}>
                    <article key={p._id} className="card" onClick={() => {console.table(p)}}>

                            <img
                                src={p.url || "https://via.placeholder.com/300x200"}
                                alt={p.patronName}
                                className="card-image"
                            />
                            <h3 className="card-title">{p.patronName}</h3>
                        </article>
                    </Link>
                ))}
            </div>

            <div className="backgroundBotonAdd"  onClick={() => {navigate("/patrones/add")}}>
                <svg
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    className="addButton"
                >
                    <path d="M11 4h2v16h-2zM4 11h16v2H4z" fill="black" />
                </svg>
            </div>
        </div>
    )

}

export default Patrones;