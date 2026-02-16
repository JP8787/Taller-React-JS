function Variable_logueado() {
    let logueado = false;
    let rol = "admin";

    function Mensaje() {
        if (logueado) {
            return "Inicie sesion";
        } else if (rol === "admin") {
            return "Panel Admin";
        } else {
            return "Panel Usuario";
        }
    }

    return (
        <div>
            <h2>Ejercicio 8</h2>
            <p>{Mensaje()}</p>
        </div>
    );
}

export default Variable_logueado;