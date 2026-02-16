function Calcular_edad() {
    function calcularEdad(anioNacimiento) {

        let anioActual = 2026;
        return anioActual - anioNacimiento
    }

    let edad1 = calcularEdad(1958)
    let edad2 = calcularEdad(2000)
    let edad3 = calcularEdad(2006)

    return (

        <div>

            <h2>Ejercicio 2 </h2>
            <p>tienes {edad1} años</p>
            <p>tienes {edad2} años</p>
            <p>tienes {edad3} años</p>

        </div>

    )
}

export default Calcular_edad