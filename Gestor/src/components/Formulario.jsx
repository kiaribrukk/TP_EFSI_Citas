import Campo from "./Campo"
import "../styles/Formulario.css"

function Formulario() {
  return (
    <form>
      <Campo label="Nombre Mascota" type="text" />
      <Campo label="Nombre Dueño" type="text" />
      <Campo label="Fecha" type="date" />
      <Campo label="Hora" type="time" />
      <Campo label="Sintomas" textarea />

      <button type="submit" className="u-full-width button-primary">
        Agregar Cita
      </button>
    </form>
  )
}

export default Formulario