const BASE_URL = 'https://jsonplaceholder.typicode.com'

/**
 * Ejecuta una petición HTTP contra la API y valida la respuesta.
 */
async function solicitar(ruta, { method = 'GET', body } = {}, mensajeError) {
  const opciones = { method }

  if (body !== undefined) {
    opciones.headers = {
      'Content-Type': 'application/json; charset=UTF-8',
    }
    opciones.body = JSON.stringify(body)
  }

  let response

  try {
    response = await fetch(`${BASE_URL}${ruta}`, opciones)
  } catch {
    throw new Error(`${mensajeError} Verifica tu conexión a internet.`)
  }

  if (!response.ok) {
    const error = new Error(`${mensajeError} (código ${response.status}).`)
    error.status = response.status
    throw error
  }

  if (response.status === 204) {
    return null
  }

  return response.json()
}

export function getUsuarios() {
  return solicitar('/users', undefined, 'No se pudieron cargar los usuarios.')
}

export function getUsuario(id) {
  return solicitar(`/users/${id}`, undefined, 'No se pudo cargar la información del usuario.')
}

export function getPublicacionesDeUsuario(id) {
  return solicitar(
    `/users/${id}/posts`,
    undefined,
    'No se pudieron cargar las publicaciones del usuario.'
  )
}

export function getPublicaciones() {
  return solicitar('/posts', undefined, 'No se pudieron cargar las publicaciones.')
}

export function crearPublicacion(datos) {
  return solicitar(
    '/posts',
    { method: 'POST', body: datos },
    'No se pudo crear la publicación.'
  )
}

export function actualizarPublicacion(id, datos) {
  return solicitar(
    `/posts/${id}`,
    { method: 'PUT', body: datos },
    'No se pudo actualizar la publicación.'
  )
}

export function eliminarPublicacion(id) {
  return solicitar(
    `/posts/${id}`,
    { method: 'DELETE' },
    'No se pudo eliminar la publicación.'
  )
}
