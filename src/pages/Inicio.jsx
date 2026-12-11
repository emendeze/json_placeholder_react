import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getPublicaciones, getUsuarios } from '../services/api.js'
import './Inicio.css'

function Inicio() {
  const [totales, setTotales] = useState({
    usuarios: null,
    publicaciones: null,
  })
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let activo = true

    async function cargarTotales() {
      try {
        const [usuarios, publicaciones] = await Promise.all([
          getUsuarios(),
          getPublicaciones(),
        ])

        if (activo) {
          setTotales({
            usuarios: usuarios.length,
            publicaciones: publicaciones.length,
          })
        }
      } catch {
        if (activo) {
          setError(true)
        }
      } finally {
        if (activo) {
          setCargando(false)
        }
      }
    }

    cargarTotales()

    return () => {
      activo = false
    }
  }, [])

  function mostrarTotal(valor) {
    if (cargando) {
      return '...'
    }
    return error || valor === null ? '—' : valor
  }

  return (
    <section className="inicio">
      <div className="inicio-hero">
        <div className="inicio-hero-contenido">
          <span className="inicio-etiqueta">Practica con React</span>
          <h1 className="inicio-titulo">
            Explora usuarios y publicaciones en un solo lugar
          </h1>
          <p className="inicio-descripcion">
            Consulta el listado de usuarios, revisa sus publicaciones y crea,
            edita o elimina entradas desde una interfaz clara y ordenada.
          </p>

          <div className="inicio-acciones">
            <Link to="/usuarios" className="inicio-boton inicio-boton-primario">
              Ver usuarios
            </Link>
            <Link
              to="/publicaciones"
              className="inicio-boton inicio-boton-secundario"
            >
              Ver publicaciones
            </Link>
          </div>
        </div>

        <div className="inicio-decoracion" aria-hidden="true" />
      </div>

      <div className="inicio-datos">
        <article className="inicio-dato">
          <span className="inicio-dato-etiqueta">Usuarios disponibles</span>
          <strong className="inicio-dato-valor">
            {mostrarTotal(totales.usuarios)}
          </strong>
          <p className="inicio-dato-texto">Perfiles con empresa y contacto.</p>
        </article>

        <article className="inicio-dato">
          <span className="inicio-dato-etiqueta">Publicaciones disponibles</span>
          <strong className="inicio-dato-valor">
            {mostrarTotal(totales.publicaciones)}
          </strong>
          <p className="inicio-dato-texto">
            Entradas que puedes crear, editar y eliminar.
          </p>
        </article>
      </div>
    </section>
  )
}

export default Inicio
