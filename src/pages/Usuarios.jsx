import { useEffect, useState } from 'react'
import { getUsuarios } from '../services/api.js'
import Cargando from '../components/Cargando.jsx'
import Mensaje from '../components/Mensaje.jsx'
import UserCard from '../components/UserCard.jsx'
import './Usuarios.css'

function Usuarios() {
  const [usuarios, setUsuarios] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let activo = true

    async function cargarUsuarios() {
      setCargando(true)
      setError('')

      try {
        const datos = await getUsuarios()
        if (activo) {
          setUsuarios(datos)
        }
      } catch (err) {
        if (activo) {
          setError(err.message || 'Ocurrió un error al cargar los usuarios.')
        }
      } finally {
        if (activo) {
          setCargando(false)
        }
      }
    }

    cargarUsuarios()

    return () => {
      activo = false
    }
  }, [])

  return (
    <section className="usuarios">
      <header className="usuarios-header">
        <h1 className="usuarios-titulo">Usuarios</h1>
        <p className="usuarios-subtitulo">
          Selecciona un usuario para consultar sus publicaciones.
        </p>
      </header>

      {cargando && <Cargando />}

      {!cargando && error && <Mensaje tipo="error" texto={error} />}

      {!cargando && !error && usuarios.length === 0 && (
        <Mensaje tipo="info" texto="No hay usuarios disponibles para mostrar." />
      )}

      {!cargando && !error && usuarios.length > 0 && (
        <div className="usuarios-grid">
          {usuarios.map((usuario) => (
            <UserCard key={usuario.id} usuario={usuario} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Usuarios
