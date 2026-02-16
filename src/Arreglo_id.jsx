function Arreglo_id() {
    let productos = [
        {id:1, nombre:"Arroz", precio:2000},
        {id:2, nombre:"Frijoles", precio:3000},
        {id:3, nombre:"Aceite", precio:5000}
    
    ];

    return (
        <div>
            <h2>Ejercicio 4</h2>

            {productos.map((i) => (
                <div key={i.id}>
                    {i.nombre} = ${i.precio}
                </div>
            ))}
           
        </div>
    )
}    

export default Arreglo_id;