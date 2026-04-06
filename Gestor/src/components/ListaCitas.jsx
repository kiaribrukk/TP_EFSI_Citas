import Cita from "./Cita"
import "../styles/ListaCitas.css"

function ListaCitas({ citas }) {
  return (
    <div className="lista-citas">
      {citas.map((cita, index) => (
        <Cita key={index} cita={cita} />
      ))}
    </div>
  )
}

export default ListaCitas