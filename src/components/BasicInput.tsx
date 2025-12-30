
type propops = {
    etiqueta: string,
    tipo: string
}

function BasicInput( props: propops){

    return(
        <div className="InputsBasicos">
            <label>{props.etiqueta}</label>
            <input type={props.tipo}/>
        </div>
    )
}

export default BasicInput;