import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getPublicacionesDeUsuario, getUsuario } from '../services/api.js'
import Cargando from '../components/Cargando.jsx'
import Mensaje from '../components/Mensaje.jsx'
import './DetalleUsuario.css'

function DetalleUsuario() {
  const { id } = useParams()
  const [usuario, setUsuario] = useState(null)
  const [publicaciones, setPublicaciones] = useState([])
  const [cargando, setCargando] = useState(true)
  const [noEncontrado, setNoEncontrado] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let activo = true

    async function cargarDetalle() {
      setCargando(true)
      setNoEncontrado(false)
      setError('')

      try {
        const datosUsuario = await getUsuario(id)
        const datosPublicaciones = await getPublicacionesDeUsuario(id)

        if (activo) {
          setUsuario(datosUsuario)
          setPublicaciones(datosPublicaciones)
        }
      } catch (err) {
        if (activo) {
          if (err.status === 404) {
            setNoEncontrado(true)
          } else {
            setError(
              err.message || 'Ocurrió un error al cargar el detalle del usuario.'
            )
          }
        }
      } finally {
        if (activo) {
          setCargando(false)
        }
      }
    }

    cargarDetalle()

    return () => {
      activo = false
    }
  }, [id])

  return (
    <section className="detalle-usuario">
      <div className="detalle-navegacion">
        <Link to="/usuarios" className="detalle-volver">
          Volver a usuarios
        </Link>
      </div>

      {cargando && <Cargando />}

      {!cargando && noEncontrado && (
        <Mensaje tipo="info" texto="Usuario no encontrado." />
      )}

      {!cargando && !noEncontrado && error && (
        <Mensaje tipo="error" texto={error} />
      )}

      {!cargando && !noEncontrado && !error && !usuario && (
        <Mensaje
          tipo="error"
          texto="No se encontró la información del usuario."
        />
      )}

      {!cargando && !noEncontrado && !error && usuario && (
        <>
          <article className="detalle-perfil">
            <h1 className="detalle-nombre">{usuario.name}</h1>
            <div className="detalle-datos">
              <p className="detalle-dato">
                <span className="detalle-etiqueta">Usuario:</span>{' '}
                @{usuario.username}
              </p>
              <p className="detalle-dato">
                <span className="detalle-etiqueta">Correo:</span> {usuario.email}
              </p>
              <p className="detalle-dato">
                <span className="detalle-etiqueta">Teléfono:</span>{' '}
                {usuario.phone}
              </p>
              <p className="detalle-dato">
                <span className="detalle-etiqueta">Empresa:</span>{' '}
                {usuario.company?.name || 'No especificada'}
              </p>
              <p className="detalle-dato">
                <span className="detalle-etiqueta">Ciudad:</span>{' '}
                {usuario.address?.city || 'No especificada'}
              </p>
              <p className="detalle-dato">
                <span className="detalle-etiqueta">Sitio web:</span>{' '}
                {usuario.website}
              </p>
            </div>
          </article>

          <div className="detalle-publicaciones">
            <h2 className="detalle-subtitulo">
              Publicaciones ({publicaciones.length})
            </h2>

            {publicaciones.length === 0 ? (
              <Mensaje
                tipo="info"
                texto="Este usuario aún no tiene publicaciones registradas."
              />
            ) : (
              <div className="detalle-publicaciones-lista">
                {publicaciones.map((publicacion) => (
                  <article key={publicacion.id} className="detalle-post-card">
                    <h3 className="detalle-post-titulo">{publicacion.title}</h3>
                    <p className="detalle-post-cuerpo">{publicacion.body}</p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </section>
  )
}

export default DetalleUsuario
