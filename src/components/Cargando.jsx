import './Cargando.css'

function Cargando() {
  return (
    <div className="cargando" role="status" aria-live="polite">
      <span className="cargando-spinner" aria-hidden="true" />
      <p className="cargando-texto">Cargando...</p>
    </div>
  )
}

export default Cargando
