function Arreglo_usuario() {
    let usuarios = [
        { id: 1, nombre: "Mariana", edad: 18, activo: true },
        { id: 2, nombre: "Jefferson", edad: 22, activo: true },
        { id: 3, nombre: "", edad: 50, activo: false },
        
    ]

    function Tarjeta(props) {
    let mostrarBoton = props.activo && props.edad >= 18;
    
    return (
        <div>
            <p>nombre: {props.nombre || "no tiene nombre"}</p>
            <p>edadd: {props.edad}</p>
            <p>activo: {props.activo ? "Si" : "No"}</p>
            {mostrarBoton && <button>Detalle</button>}
        </div>
    );
}

return (
    <div>
        <h2>Ejercicio 10</h2>
        {usuarios.map((usuario) => (
            <Tarjeta key={usuario.id} {...usuario} />
        ))}
    </div>
    );
}

export default Arreglo_usuario