import "../styles/ListaCitas.css"
import Cita from "./Cita"

function ListaCitas({ citas, eliminarCita }) {
  return (
    <div className="lista-citas">
      {citas.map((cita, index) => (
        <Cita
          key={index}
          cita={cita}
          index={index}
          eliminarCita={eliminarCita}
        />
      ))}
    </div>
  )
}

export default ListaCitas