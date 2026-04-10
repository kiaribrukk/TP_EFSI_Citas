import { useState } from "react"

function Formulario({ agregarCita }) {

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

    // validación simple
    if (
      !cita.mascota ||
      !cita.propietario ||
      !cita.fecha ||
      !cita.hora ||
      !cita.sintomas
    ) return

    agregarCita(cita)

    // reset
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
      <input
        type="text"
        name="mascota"
        className="u-full-width"
        placeholder="Nombre Mascota"
        value={cita.mascota}
        onChange={handleChange}
      />

      <label>Nombre Dueño</label>
      <input
        type="text"
        name="propietario"
        className="u-full-width"
        placeholder="Nombre dueño de la mascota"
        value={cita.propietario}
        onChange={handleChange}
      />

      <label>Fecha</label>
      <input
        type="date"
        name="fecha"
        className="u-full-width"
        value={cita.fecha}
        onChange={handleChange}
      />

      <label>Hora</label>
      <input
        type="time"
        name="hora"
        className="u-full-width"
        value={cita.hora}
        onChange={handleChange}
      />

      <label>Sintomas</label>
      <textarea
        name="sintomas"
        className="u-full-width"
        value={cita.sintomas}
        onChange={handleChange}
      ></textarea>

      <button type="submit" className="u-full-width button-primary">
        Agregar Cita
      </button>
    </form>
  )
}

export default Formulario