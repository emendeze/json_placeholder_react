import { Link } from 'react-router-dom'
import './UserCard.css'

function UserCard({ usuario }) {
  return (
    <article className="user-card">
      <div className="user-card-contenido">
        <h2 className="user-card-nombre">{usuario.name}</h2>
        <p className="user-card-dato">
          <span className="user-card-etiqueta">Correo:</span> {usuario.email}
        </p>
        <p className="user-card-dato">
          <span className="user-card-etiqueta">Empresa:</span>{' '}
          {usuario.company?.name || 'No especificada'}
        </p>
      </div>

      <Link
        to={`/usuarios/${usuario.id}`}
        className="user-card-boton"
      >
        Ver publicaciones
      </Link>
    </article>
  )
}

export default UserCard
