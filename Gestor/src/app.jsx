import { useState } from "react"
import Header from "./components/Header"
import Formulario from "./components/Formulario"
import ListaCitas from "./components/ListaCitas"
import Contenedor from "./components/Contenedor"
import Columna from "./components/Columna"
import Titulo from "./components/Titulo"

function App() {

  const [citas] = useState([
    {
      mascota: "Nina",
      propietario: "Martin",
      fecha: "2021-08-05",
      hora: "08:20",
      sintomas: "Le duele la pierna"
    }
  ])

  return (
    <>
      <Header />

      <Contenedor>
        <Columna>
          <Titulo texto="Crear mi Cita" />
          <Formulario />
        </Columna>

        <Columna>
          <Titulo texto="Administra tus citas" />
          <ListaCitas citas={citas} />
        </Columna>
      </Contenedor>
    </>
  )
}

export default App