import './PostCard.css'

function PostCard({ publicacion, onEditar, onEliminar, eliminando = false }) {
  return (
    <article className="post-card">
      <div className="post-card-contenido">
        <span className="post-card-usuario">Usuario #{publicacion.userId}</span>
        <h2 className="post-card-titulo">{publicacion.title}</h2>
        <p className="post-card-texto">{publicacion.body}</p>
      </div>

      <div className="post-card-acciones">
        <button
          type="button"
          className="post-card-btn post-card-btn-editar"
          onClick={() => onEditar?.(publicacion)}
          disabled={eliminando}
        >
          Editar
        </button>
        <button
          type="button"
          className="post-card-btn post-card-btn-eliminar"
          onClick={() => onEliminar?.(publicacion)}
          disabled={eliminando}
        >
          {eliminando ? 'Eliminando...' : 'Eliminar'}
        </button>
      </div>
    </article>
  )
}

export default PostCard
