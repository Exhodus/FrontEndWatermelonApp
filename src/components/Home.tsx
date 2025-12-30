import { Link, useNavigate } from "react-router-dom";

function Home() {

    const navigate = useNavigate();

    return (
        <div className="containerHome">
            <div>
                <p className="textoBonito">
                    Andrea, bienvenida a tu web. <br/>
                    Espero que te haga tanta ilusión como la que me hizo a mi hacerla.<br/>
                    La verdad es que he tardado más de lo esperado en hacerla y que quede más o menos presentable.<br/>
                    Espero que te gusten los colores que he escogido y, por supuesto, se pueden cambiar.<br/>
                    Pero basta de contarte mi vida. Qué puedes hacer aqui:<br/>
                    <ol>
                        <li>Guadrar patrones de crochet</li>
                        <li>Ver patrones de crochet</li>
                        <li>Ya está, no te flipes.</li>
                    </ol>

                    La verdad esque hay que seguir retocando cositas pero por ahora es funcional.

                    <br/><br/>
                    Todo es modificable. Si hay algo que no te guste o prefieras de otra forma dimelo.<br/>
                    Disfruta mi amor<br/>
                    Wiwiwi<br/>
                    <img src="/public/wiwiwi-cat-kitty.gif" width={250} height={250} alt="wiwiwi"/>


                </p>
            </div>
            <div id="Menu">
                <h1 className={"textOutline"}>Watermelon app </h1>
                <div className='containerBotones'>
                    <Link to="/patrones">
                        <button onClick={() => navigate("/patrones")}>Ver Patrones</button>
                    </Link>
                    <Link to={"/patrones/add"}>
                        <button onClick={() => navigate("/patrones/add")}>Guardar Patrones</button>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Home;