# app-jsonplaceholder-react

Actividad individual: aplicación React que consume la API pública JSONPlaceholder.
Vistas: Inicio, Usuarios, Detalle por usuario y Publicaciones (crear, editar, eliminar).

## Reglas del agente
- Haz solo lo que se pide. Nada extra.
- No toques archivos que no sean necesarios para la tarea.
- No instales dependencias sin pedir permiso.
- No leas archivos innecesarios (ni `node_modules`).
- Respuestas cortas, sin explicaciones largas.
- Al terminar cada tarea, da un resumen de **5 líneas** de lo que hiciste.
- Todo el texto visible para el usuario va en **español**.

## Stack y restricciones
- React + Vite + **JavaScript** (sin TypeScript).
- Gestor de paquetes: **pnpm** (nunca npm ni yarn). Dev: `pnpm dev`.
- Rutas con `react-router-dom` (ya instalado por el usuario).
- Consumo de la API con **`fetch`** (sin axios).
- **CSS normal** con variables. Sin Tailwind ni librerías de UI.
- Solo componentes funcionales y hooks (`useState`, `useEffect`, `useParams`, `useNavigate`).
- Sin `.env`: la API es pública y no usa clave.

## API: JSONPlaceholder
- Base URL: `https://jsonplaceholder.typicode.com` (constante en `src/services/api.js`).
- Único lugar con `fetch`: `src/services/api.js`. Los componentes y páginas no llaman a `fetch`.
- Endpoints que se usan:
  - `GET /users` y `GET /users/:id`
  - `GET /users/:id/posts` (publicaciones de un usuario)
  - `GET /posts`
  - `POST /posts`, `PUT /posts/:id`, `DELETE /posts/:id`
- Cada función de `api.js` valida `response.ok` y lanza un `Error` en español si falla.
- **La API simula las escrituras y no guarda nada.** Tras crear, editar o eliminar, la app debe actualizar su propio estado con `useState` (spread, `.map()`, `.filter()`).
- `POST /posts` siempre devuelve `id: 101`. Genera un id propio único (por ejemplo `Date.now()`) para la `key` de React y para identificar el post.
- Una publicación creada en la app no existe en el servidor. Al editarla o eliminarla, **no llames a la API para ids locales** (id mayor que 100): actualiza solo el estado. Verifica este comportamiento en el navegador antes de darlo por bueno.

## Rutas
- `/` → Inicio
- `/usuarios` → Usuarios
- `/usuarios/:id` → DetalleUsuario
- `/publicaciones` → Publicaciones
- `*` → NoEncontrado

## Estructura
- `src/services/` → `api.js`.
- `src/components/` → Layout, Navbar, Mensaje, Cargando, UserCard, PostCard, PostForm. Cada uno con su `.css` o en `index.css` de forma ordenada.
- `src/pages/` → Inicio, Usuarios, DetalleUsuario, Publicaciones, NoEncontrado.
- `src/styles/` → `variables.css` (única fuente de colores, fuentes y radios) y `global.css`, importados en `main.jsx`.
- `src/App.jsx` → rutas.
- `src/main.jsx` → `BrowserRouter`.

## Requisitos de la actividad (no los rompas)
- **Inicio:** diseño claro y ordenado, con botones o enlaces hacia Usuarios y Publicaciones.
- **Usuarios:** `GET /users`; cada tarjeta muestra nombre, correo y empresa, y un botón "Ver publicaciones" que lleva a `/usuarios/:id`.
- **Detalle por usuario:** publicaciones filtradas por ese usuario; mensaje amigable si no hay publicaciones.
- **Publicaciones:** `GET /posts`; crear, editar y eliminar; formularios validados antes de enviar.
- **Formularios:** ningún campo vacío (`trim()`), mensaje de error junto al campo y no se envía con errores.
- **Mensajes claros** (componente `Mensaje`) al crear, editar, eliminar y cuando no hay datos. También para errores de red.
- Estado de carga visible (`Cargando`) en cada petición.
- Componentes organizados y reutilizables; sin lógica duplicada.
- Sin errores ni advertencias en la consola. Sin `console.log` olvidados.
- Cada `.map()` con `key` única y estable.

## Diseño
- Limpio y ordenado, con una paleta de pocos colores definida una sola vez en `variables.css`.
- Los componentes usan `var(--...)`, sin valores fijos de color.
- Responsive: mobile-first, con media queries. Se ve bien en celular y escritorio.

## Despliegue (solo cuando se pida)
- Hosting gratuito: Netlify o Vercel.
- Con `BrowserRouter` añade la regla SPA para que recargar una ruta no dé 404:
  - Netlify: `public/_redirects` con `/* /index.html 200`.
  - Vercel: `vercel.json` con rewrite de todas las rutas a `/index.html`.
- Antes de desplegar corre `pnpm build` y reporta los errores sin corregirlos.
- Build command: `pnpm build`. Directorio de salida: `dist`.
