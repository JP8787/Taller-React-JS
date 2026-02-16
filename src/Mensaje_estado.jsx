function mensajeEstado() {

   let activo = false;
   
   return (
      <div>
         <h2>Ejercicio 3</h2>
         <p>{activo ? <span>Activo</span> : <span>Inactivo</span>}</p>
         
      </div>
   )
}


export default mensajeEstado;