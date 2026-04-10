import { useState } from "react"
import Header from "./components/Header"
import Formulario from "./components/Formulario"
import ListaCitas from "./components/ListaCitas"
import Contenedor from "./components/Contenedor"
import Columna from "./components/Columna"
import Titulo from "./components/Titulo"

function App() {

  const [citas, setCitas] = useState([
    {
      mascota: "Nina",
      propietario: "Martin",
      fecha: "2021-08-05",
      hora: "08:20",
      sintomas: "Le duele la pierna"
    }
  ])

  const agregarCita = (cita) => {
    setCitas([...citas, cita])
  }

  const eliminarCita = (index) => {
    const nuevas = citas.filter((_, i) => i !== index)
    setCitas(nuevas)
  }

  return (
    <>
      <Header />

      <Contenedor>
        <Columna>
          <Titulo texto="Crear mi Cita" />
          <Formulario agregarCita={agregarCita} />
        </Columna>

        <Columna>
          <Titulo texto="Administra tus citas" />
          <ListaCitas citas={citas} eliminarCita={eliminarCita} />
        </Columna>
      </Contenedor>
    </>
  )
}

export default App