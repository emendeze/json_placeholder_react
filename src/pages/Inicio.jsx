import { Link } from 'react-router-dom'
import './Inicio.css'

function Inicio() {
  return (
    <section className="inicio">
      <div className="inicio-card">
        <h1 className="inicio-titulo">Bienvenido a App JSONPlaceholder</h1>
        <p className="inicio-descripcion">
          Explora el listado de usuarios, revisa sus publicaciones y crea, edita
          o elimina entradas desde un solo lugar.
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
    </section>
  )
}

export default Inicio
