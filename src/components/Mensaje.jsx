import './Mensaje.css'

const TIPOS_VALIDOS = new Set(['exito', 'error', 'info'])

function Mensaje({ tipo = 'info', texto, onCerrar }) {
  if (!texto) {
    return null
  }

  const tipoClase = TIPOS_VALIDOS.has(tipo) ? tipo : 'info'

  return (
    <div
      className={`mensaje mensaje-${tipoClase}`}
      role={tipoClase === 'error' ? 'alert' : 'status'}
    >
      <p className="mensaje-texto">{texto}</p>
      {onCerrar && (
        <button
          type="button"
          className="mensaje-cerrar"
          onClick={onCerrar}
          aria-label="Cerrar mensaje"
        >
          ×
        </button>
      )}
    </div>
  )
}

export default Mensaje
