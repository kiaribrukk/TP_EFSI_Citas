import { useState } from "react"
import "../styles/Formulario.css"

function Formulario({ setCitas }) {

  const [cita, setCita] = useState({
    mascota: "",
    propietario: "",
    fecha: "",
    hora: "",
    sintomas: ""
  })

  const handleChange = (e) => {
    setCita({
      ...cita,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (
      !cita.mascota ||
      !cita.propietario ||
      !cita.fecha ||
      !cita.hora ||
      !cita.sintomas
    ) return

    setCitas(prev => [...prev, cita])

    setCita({
      mascota: "",
      propietario: "",
      fecha: "",
      hora: "",
      sintomas: ""
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>Nombre Mascota</label>
      <input type="text" name="mascota" onChange={handleChange} value={cita.mascota} />

      <label>Nombre Dueño</label>
      <input type="text" name="propietario" onChange={handleChange} value={cita.propietario} />

      <label>Fecha</label>
      <input type="date" name="fecha" onChange={handleChange} value={cita.fecha} />

      <label>Hora</label>
      <input type="time" name="hora" onChange={handleChange} value={cita.hora} />

      <label>Sintomas</label>
      <textarea name="sintomas" onChange={handleChange} value={cita.sintomas}></textarea>

      <button type="submit" className="button-primary">
        Agregar Cita
      </button>
    </form>
  )
}

export default Formulario