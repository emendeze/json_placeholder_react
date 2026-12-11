import { useEffect, useState } from 'react'
import {
  actualizarPublicacion,
  crearPublicacion,
  eliminarPublicacion,
  getPublicaciones,
} from '../services/api.js'
import Cargando from '../components/Cargando.jsx'
import Mensaje from '../components/Mensaje.jsx'
import PostCard from '../components/PostCard.jsx'
import PostForm from '../components/PostForm.jsx'
import './Publicaciones.css'

const ID_MAX_API = 100

function Publicaciones() {
  const [publicaciones, setPublicaciones] = useState([])
  const [cargando, setCargando] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [eliminandoId, setEliminandoId] = useState(null)
  const [publicacionEditando, setPublicacionEditando] = useState(null)
  const [error, setError] = useState('')
  const [mensaje, setMensaje] = useState(null)

  useEffect(() => {
    if (mensaje?.tipo !== 'exito') {
      return undefined
    }

    const temporizador = setTimeout(() => {
      setMensaje(null)
    }, 4000)

    return () => clearTimeout(temporizador)
  }, [mensaje])

  useEffect(() => {
    let activo = true

    async function cargarPublicaciones() {
      setCargando(true)
      setError('')

      try {
        const datos = await getPublicaciones()
        if (activo) {
          setPublicaciones(datos)
        }
      } catch (err) {
        if (activo) {
          setError(
            err.message || 'Ocurrió un error al cargar las publicaciones.'
          )
        }
      } finally {
        if (activo) {
          setCargando(false)
        }
      }
    }

    cargarPublicaciones()

    return () => {
      activo = false
    }
  }, [])

  function handleSeleccionarEdicion(publicacion) {
    setPublicacionEditando(publicacion)
    setMensaje(null)
    window.scrollTo?.({ top: 0, behavior: 'smooth' })
  }

  function handleCancelarEdicion() {
    setPublicacionEditando(null)
  }

  async function handleCrearPublicacion(datos) {
    setGuardando(true)
    setMensaje(null)

    try {
      const creada = await crearPublicacion({
        ...datos,
        userId: 1,
      })

      const nuevaPublicacion = {
        ...creada,
        id: Date.now(),
      }

      setPublicaciones((prev) => [nuevaPublicacion, ...prev])
      setMensaje({
        tipo: 'exito',
        texto: 'Publicación creada correctamente',
      })
      return true
    } catch (err) {
      setMensaje({
        tipo: 'error',
        texto: err.message || 'No se pudo crear la publicación.',
      })
      return false
    } finally {
      setGuardando(false)
    }
  }

  async function handleActualizarPublicacion(datos) {
    const objetivo = publicacionEditando
    setGuardando(true)
    setMensaje(null)

    try {
      let datosActualizados = datos

      if (objetivo.id <= ID_MAX_API) {
        const respuesta = await actualizarPublicacion(objetivo.id, {
          ...objetivo,
          ...datos,
        })
        datosActualizados = { ...datos, ...respuesta }
      }

      setPublicaciones((prev) =>
        prev.map((item) =>
          item.id === objetivo.id ? { ...item, ...datosActualizados } : item
        )
      )
      setPublicacionEditando(null)
      setMensaje({
        tipo: 'exito',
        texto: 'Publicación actualizada correctamente',
      })
      return true
    } catch (err) {
      setMensaje({
        tipo: 'error',
        texto: err.message || 'No se pudo actualizar la publicación.',
      })
      return false
    } finally {
      setGuardando(false)
    }
  }

  async function handleEliminarPublicacion(publicacion) {
    setEliminandoId(publicacion.id)
    setMensaje(null)

    try {
      if (publicacion.id <= ID_MAX_API) {
        await eliminarPublicacion(publicacion.id)
      }

      setPublicaciones((prev) =>
        prev.filter((item) => item.id !== publicacion.id)
      )

      if (publicacionEditando?.id === publicacion.id) {
        setPublicacionEditando(null)
      }

      setMensaje({
        tipo: 'exito',
        texto: 'Publicación eliminada correctamente',
      })
    } catch (err) {
      setMensaje({
        tipo: 'error',
        texto: err.message || 'No se pudo eliminar la publicación.',
      })
    } finally {
      setEliminandoId(null)
    }
  }

  function handleEnviarFormulario(datos) {
    if (publicacionEditando) {
      return handleActualizarPublicacion(datos)
    }
    return handleCrearPublicacion(datos)
  }

  return (
    <section className="publicaciones">
      <header className="publicaciones-header">
        <h1 className="publicaciones-titulo">Publicaciones</h1>
        <p className="publicaciones-subtitulo">
          Listado general de publicaciones disponibles.
        </p>
      </header>

      <PostForm
        onEnviar={handleEnviarFormulario}
        enviando={guardando}
        publicacionEditando={publicacionEditando}
        onCancelar={handleCancelarEdicion}
      />

      {(guardando || eliminandoId !== null) && <Cargando />}

      {mensaje && (
        <Mensaje
          tipo={mensaje.tipo}
          texto={mensaje.texto}
          onCerrar={() => setMensaje(null)}
        />
      )}

      {cargando && <Cargando />}

      {!cargando && error && <Mensaje tipo="error" texto={error} />}

      {!cargando && !error && publicaciones.length === 0 && (
        <Mensaje tipo="info" texto="No hay publicaciones disponibles" />
      )}

      {!cargando && !error && publicaciones.length > 0 && (
        <div className="publicaciones-grid">
          {publicaciones.map((publicacion) => (
            <PostCard
              key={publicacion.id}
              publicacion={publicacion}
              onEditar={handleSeleccionarEdicion}
              onEliminar={handleEliminarPublicacion}
              eliminando={eliminandoId === publicacion.id}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default Publicaciones
