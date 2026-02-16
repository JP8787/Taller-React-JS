function Componente_perfil({ nombre, edad, ciudad }) {

    return (
        <div>
            <h2>Ejercicio 7</h2>
            <p>{nombre} {edad} {ciudad ? ` ${ciudad}` : `Ciudad no registrada`}</p>
           
        </div>
    )
}

export default Componente_perfil;