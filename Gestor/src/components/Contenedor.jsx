import "../styles/Layout.css"

function Contenedor({ children }) {
  return (
    <div className="container">
      <div className="row">
        {children}
      </div>
    </div>
  )
}

export default Contenedor