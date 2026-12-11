import { useEffect, useState } from 'react'
import './PostForm.css'

const CAMPOS_INICIALES = { titulo: '', texto: '' }

function PostForm({
  onEnviar,
  enviando = false,
  publicacionEditando = null,
  onCancelar,
}) {
  const [campos, setCampos] = useState(CAMPOS_INICIALES)
  const [errores, setErrores] = useState({})

  const esEdicion = Boolean(publicacionEditando)

  useEffect(() => {
    if (publicacionEditando) {
      setCampos({
        titulo: publicacionEditando.title ?? '',
        texto: publicacionEditando.body ?? '',
      })
    } else {
      setCampos(CAMPOS_INICIALES)
    }
    setErrores({})
  }, [publicacionEditando])

  function validar() {
    const nuevosErrores = {}

    if (!campos.titulo.trim()) {
      nuevosErrores.titulo = 'El título es obligatorio.'
    }

    if (!campos.texto.trim()) {
      nuevosErrores.texto = 'El texto es obligatorio.'
    }

    return nuevosErrores
  }

  function handleChange(evento) {
    const { name, value } = evento.target

    setCampos((prev) => ({ ...prev, [name]: value }))

    if (errores[name]) {
      setErrores((prev) => ({ ...prev, [name]: '' }))
    }
  }

  async function handleSubmit(evento) {
    evento.preventDefault()

    const nuevosErrores = validar()
    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores)
      return
    }

    const exito = await onEnviar({
      title: campos.titulo.trim(),
      body: campos.texto.trim(),
    })

    if (exito !== false && !esEdicion) {
      setCampos(CAMPOS_INICIALES)
      setErrores({})
    }
  }

  const textoBoton = enviando
    ? esEdicion
      ? 'Guardando...'
      : 'Publicando...'
    : esEdicion
      ? 'Guardar cambios'
      : 'Crear publicación'

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <h2 className="post-form-titulo">
        {esEdicion ? 'Editar publicación' : 'Nueva publicación'}
      </h2>

      <div className="post-form-campo">
        <label htmlFor="post-titulo" className="post-form-label">
          Título
        </label>
        <input
          id="post-titulo"
          name="titulo"
          type="text"
          className={`post-form-input ${errores.titulo ? 'post-form-input-error' : ''}`}
          value={campos.titulo}
          onChange={handleChange}
          placeholder="Escribe el título de la publicación"
          disabled={enviando}
          aria-invalid={Boolean(errores.titulo)}
          aria-describedby={errores.titulo ? 'error-post-titulo' : undefined}
        />
        {errores.titulo && (
          <p id="error-post-titulo" className="post-form-error" role="alert">
            {errores.titulo}
          </p>
        )}
      </div>

      <div className="post-form-campo">
        <label htmlFor="post-texto" className="post-form-label">
          Texto
        </label>
        <textarea
          id="post-texto"
          name="texto"
          rows="4"
          className={`post-form-textarea ${errores.texto ? 'post-form-input-error' : ''}`}
          value={campos.texto}
          onChange={handleChange}
          placeholder="Escribe el contenido de la publicación"
          disabled={enviando}
          aria-invalid={Boolean(errores.texto)}
          aria-describedby={errores.texto ? 'error-post-texto' : undefined}
        />
        {errores.texto && (
          <p id="error-post-texto" className="post-form-error" role="alert">
            {errores.texto}
          </p>
        )}
      </div>

      <div className="post-form-acciones">
        <button type="submit" disabled={enviando}>
          {textoBoton}
        </button>

        {esEdicion && (
          <button
            type="button"
            className="post-form-cancelar"
            onClick={onCancelar}
            disabled={enviando}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}

export default PostForm
