import Cita from "./Cita"
import "../styles/ListaCitas.css"

function ListaCitas({ citas, setCitas }) {

  const eliminarCita = (index) => {
    const confirmar = window.confirm("¿Eliminar esta cita?")
    if (!confirmar) return

    const nuevas = citas.filter((_, i) => i !== index)
    setCitas(nuevas)
  }

  return (
    <div className="lista-citas">
      {citas.length === 0 ? (
        <p style={{ color: "white", textAlign: "center" }}>
          No hay citas
        </p>
      ) : (
        citas.map((cita, index) => (
          <Cita
            key={index}
            cita={cita}
            index={index}
            eliminarCita={eliminarCita}
          />
        ))
      )}
    </div>
  )
}

export default ListaCitas