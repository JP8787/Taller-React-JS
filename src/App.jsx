import './App.css'
import Frase from'./Frase'
import Calcular_edad from './Calcular_edad'
import Mensaje_estado from './Mensaje_estado'
import Arreglo_id from './Arreglo_id'
import Arreglo_producto from './Arreglo_producto'
import Componente_hijo from './Componente_hijo'
import Componente_perfil from './Componente_perfil'
import Variable_logueado from './Variable_logueado '
import Arreglo_notificaciones from './Arreglo_ notificaciones'
import Arreglo_usuario from './Arreglo_usuario'

function App() {
  

  return (
    <>
      <Frase/>
      <Calcular_edad />
      <Mensaje_estado />
      <Arreglo_id />
      <Arreglo_producto />
      <Componente_hijo mensaje="Hola" nombre="Jefferson"/>
      <Componente_hijo mensaje="Buenas noches" nombre="Sofia" />
      <Componente_hijo mensaje="Feliz cumpleaños" nombre="Mariana" />
      <Componente_perfil nombre="Jefferson" edad={30} ciudad="Popayán" />
      <Componente_perfil nombre="Sofia" edad={25} ciudad="" />
      <Variable_logueado />
      <Arreglo_notificaciones />
      <Arreglo_usuario />


    </>
  )
}

export default App
