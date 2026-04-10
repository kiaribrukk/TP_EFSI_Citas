import { useState } from "react"
import Header from "./components/Header.jsx"
import Formulario from "./components/Formulario.jsx"
import ListaCitas from "./components/ListaCitas.jsx"
import Contenedor from "./components/Contenedor.jsx"
import Columna from "./components/Columna.jsx"
import Titulo from "./components/Titulo.jsx"

export interface CitaType {
  mascota: string
  propietario: string
  fecha: string
  hora: string
  sintomas: string
}

function App() {

  const [citas, setCitas] = useState<CitaType[]>([
    {
      mascota: "Nina",
      propietario: "Martin",
      fecha: "2021-08-05",
      hora: "08:20",
      sintomas: "Le duele la pierna"
    }
  ])

  const agregarCita = (cita: CitaType) => {
    setCitas([...citas, cita])
  }

  const eliminarCita = (index: number) => {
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