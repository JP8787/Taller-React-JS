function Arreglo_notificaciones() {
    let notificaciones = ["Nuevo mensaje", "Actualización disponible", "Nuevo video"];
    let mostrarNotificaciones = false;

    function renderizarContenido() {
        if (mostrarNotificaciones && notificaciones.length > 0) {
            return (
                <div>
                    {notificaciones.map((notificacion, index) => (
                        <p key={index}>{notificacion}</p>
                    ))}
                </div>
            )
        } else {
            return <p>No hay notificaciones</p>;
        }
    }

    return (
        <div>
            <h2>Ejercicio 9</h2>
            {renderizarContenido()}
        </div>  
    )
}

export default Arreglo_notificaciones;