import "../styles/Cita.css"

function Cita({ cita, index, eliminarCita }) {

  return (
    <div className="cita">
      <p>Mascota: <span>{cita.mascota}</span></p>
      <p>Dueño: <span>{cita.propietario}</span></p>
      <p>Fecha: <span>{cita.fecha}</span></p>
      <p>Hora: <span>{cita.hora}</span></p>
      <p>Sintomas: <span>{cita.sintomas}</span></p>

      <button
        className="eliminar"
        onClick={() => eliminarCita(index)}
      >
        Eliminar ×
      </button>
    </div>
  )
}

export default Cita