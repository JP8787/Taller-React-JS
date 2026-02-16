function Arreglo_producto() {
    let productos = [
        {id:1, nombre:"Arroz", precio:2000 , stock: 6},
        {id:2, nombre:"Frijoles", precio:3000, stock: 8},
        {id:3, nombre:"Aceite", precio:5000, stock: 0}   
    ]

    return (
        <div>
            <h2>Ejercicio 5</h2>
            {productos.map((i) => (
                <div key={i.id}>
                    {i.nombre} = ${i.precio} en stock: {i.stock <=0 ? "Agotado":"Disponible"}
                </div>
            ))}
        </div>
    )
}        

export default Arreglo_producto;