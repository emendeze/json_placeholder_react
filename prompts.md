# Prompts para Antigravity CLI: App JSONPlaceholder con React

## Paso 0: lo manual (lo haces tú, sin agente)
1. Crea el proyecto en una carpeta sin espacios en el nombre:
   `pnpm create vite@latest app-jsonplaceholder-react --template react`
2. Entra a la carpeta, e instala: `pnpm install`
3. Instala las rutas: `pnpm add react-router-dom`
4. Copia `AGENTS-jsonplaceholder.md` a la raíz del proyecto con el nombre **`AGENTS.md`**.
5. Confirma que `.gitignore` incluya `node_modules` y `dist`.
6. Haz una copia de seguridad de la carpeta y corre `pnpm dev` en otra terminal. Deja el navegador abierto en la URL que muestre.

No hace falta `.env`: la API es pública.

Un prompt a la vez. Revisa lo indicado antes de pasar al siguiente.

## Fase 1: Base y estilos

### 1. Limpiar la plantilla
```
Elimina el contenido de ejemplo de Vite: src/App.css, src/index.css y los archivos de src/assets. Deja App.jsx mostrando solo un h1 "App JSONPlaceholder". Crea las carpetas vacías src/services, src/components, src/pages y src/styles si no existen. Si algo se importa desde otro archivo, dime dónde antes de borrarlo.
```
**Revisa:** la página muestra solo el título, sin logo de Vite y sin errores en la consola (F12).

### 2. Variables y estilos globales
```
Crea src/styles/variables.css con variables de diseño y úsalas como única fuente de estilo:
Colores: --color-primary #4F46E5, --color-primary-hover #4338CA, --color-on-primary #FFFFFF, --color-bg #F8FAFC, --color-surface #FFFFFF, --color-text #0F172A, --color-text-muted #475569, --color-border #E2E8F0, --color-success #15803D, --color-success-bg #DCFCE7, --color-error #B91C1C, --color-error-bg #FEE2E2, --color-info #1D4ED8, --color-info-bg #DBEAFE.
Radios: --radius-sm 6px, --radius-md 12px, --radius-full 9999px.
Sombra: --shadow-card 0 1px 3px rgba(15,23,42,0.1).
Espaciados: 4, 8, 16, 24, 32, 48 px.
Fuente: --font-body con la pila de sistema (system-ui, sans-serif).
Crea src/styles/global.css con un reset básico, estilos de body (fondo, color de texto, fuente), enlaces, botones base y un contenedor .container de ancho máximo 1100px centrado. Importa ambos en main.jsx. No toques nada más.
```
**Revisa:** el fondo es gris muy claro, el texto oscuro y la fuente cambia.

## Fase 2: Rutas y estructura

### 3. Rutas y páginas vacías
```
Configura BrowserRouter en main.jsx y las rutas en App.jsx. Crea en src/pages un archivo por página, cada una con solo un título h1 en español: Inicio ("/"), Usuarios ("/usuarios"), DetalleUsuario ("/usuarios/:id"), Publicaciones ("/publicaciones") y NoEncontrado ("*"). No cambies nada más.
```
**Revisa:** escribe cada URL a mano y ves su título. Una URL inventada muestra la página no encontrada.

### 4. Layout y Navbar
```
Crea los componentes Layout y Navbar en src/components con su CSS. Navbar: marca "App JSONPlaceholder" a la izquierda y enlaces Inicio, Usuarios y Publicaciones con NavLink y estilo de enlace activo. Layout: Navbar arriba y el contenido de la ruta en un .container (usa Outlet). Envuelve las rutas con Layout en App.jsx. En pantallas pequeñas el menú se acomoda sin desbordar.
```
**Revisa:** el menú aparece en todas las páginas, el enlace activo cambia al navegar y en móvil no hay scroll horizontal.

### 5. Mensaje y Cargando
```
Crea los componentes Mensaje y Cargando en src/components con su CSS. Mensaje recibe tipo ("exito", "error" o "info") y texto, y usa las variables de color de cada tipo. Cargando muestra un indicador animado con el texto "Cargando...". No los uses todavía en ninguna página.
```
**Revisa:** aún no se ven en la app, pero no hay errores en la consola.

## Fase 3: API y vistas

### 6. Servicio de API
```
Crea src/services/api.js según AGENTS.md con estas funciones: getUsuarios, getUsuario(id), getPublicacionesDeUsuario(id), getPublicaciones, crearPublicacion(datos), actualizarPublicacion(id, datos), eliminarPublicacion(id). Todas usan fetch, validan response.ok y lanzan un Error con mensaje en español si falla. No uses las funciones en ninguna página todavía.
```
**Revisa:** abre api.js y confirma que está la URL base y las 7 funciones.

### 7. Inicio
```
Construye la página Inicio: título de bienvenida, una frase corta explicando la app y dos botones grandes con Link hacia /usuarios y /publicaciones. Diseño claro y ordenado, centrado, usando solo variables de estilo.
```
**Revisa:** los dos botones llevan a sus páginas y se ve bien en móvil.

### 8. Usuarios
```
Crea el componente UserCard en src/components y construye la página Usuarios. Usa useState y useEffect con getUsuarios. Cada tarjeta muestra nombre, correo y nombre de la empresa, y un botón "Ver publicaciones" con Link a /usuarios/:id. Muestra Cargando mientras carga y Mensaje de error si falla. Cuadrícula responsive de tarjetas.
```
**Revisa:** aparecen 10 usuarios con nombre, correo y empresa. Apaga el wifi y recarga: debe verse el mensaje de error.

### 9. Detalle por usuario
```
Construye la página DetalleUsuario: lee el id con useParams, carga el usuario y sus publicaciones con getUsuario y getPublicacionesDeUsuario. Muestra los datos del usuario arriba y sus publicaciones abajo. Si no hay publicaciones, muestra un Mensaje de tipo info con un texto amigable. Incluye un enlace "Volver a usuarios". Cargando y error como en Usuarios.
```
**Revisa:** desde Usuarios entras al detalle y ves las publicaciones de ese usuario. Prueba `/usuarios/999`: debe mostrar un mensaje claro, sin pantalla en blanco.

## Fase 4: Publicaciones (crear, editar, eliminar)

### 10. Listado de publicaciones
```
Crea el componente PostCard en src/components y construye la lista en la página Publicaciones con getPublicaciones. Guarda las publicaciones en un estado de la página. Cada tarjeta muestra título, texto y userId, con botones "Editar" y "Eliminar" sin lógica todavía. Cargando, error y un Mensaje info si la lista está vacía.
```
**Revisa:** aparecen las 100 publicaciones y no hay advertencias de "key" en la consola.

### 11. Formulario de crear
```
Crea el componente PostForm en src/components con campos título y texto. Validación: ningún campo vacío (trim), mensaje de error junto a cada campo y no envía si hay errores. Úsalo en Publicaciones para crear: llama a crearPublicacion, y con el resultado agrega la nueva publicación al inicio del estado con un id propio (Date.now()), no el que devuelve la API. Muestra un Mensaje de éxito "Publicación creada correctamente". Limpia el formulario al terminar.
```
**Revisa:** envía vacío (errores, no se crea), solo espacios (errores) y datos válidos (aparece arriba y sale el mensaje de éxito). Crea dos seguidas: no debe haber advertencia de keys repetidas.

### 12. Editar
```
Implementa la edición: al pulsar "Editar" en una publicación, carga sus datos en PostForm y cambia el botón a "Guardar cambios", con una opción "Cancelar". Usa la misma validación. Al guardar, si el id es de la API (100 o menos) llama a actualizarPublicacion; si es local, actualiza solo el estado. Reemplaza el elemento en el estado con map y muestra un Mensaje de éxito "Publicación actualizada correctamente".
```
**Revisa:** edita una publicación original y una que tú creaste. Ambas cambian en pantalla y no sale error en la consola.

### 13. Eliminar
```
Implementa eliminar: al pulsar "Eliminar", si el id es de la API llama a eliminarPublicacion; si es local, solo actualiza el estado. Quita el elemento con filter y muestra un Mensaje de éxito "Publicación eliminada correctamente". Si la lista queda vacía, muestra el Mensaje info "No hay publicaciones disponibles".
```
**Revisa:** elimina una original y una creada por ti. Ambas desaparecen y sale el mensaje.

### 14. Mensajes y errores en todas las vistas
```
Revisa solo Usuarios, DetalleUsuario y Publicaciones: que todos los mensajes estén en español, que los de éxito se ocultan solos después de 4 segundos o se pueden cerrar, y que los errores de red muestren un Mensaje de error en vez de dejar la pantalla vacía. No cambies el diseño.
```
**Revisa:** crea, edita, elimina y ves cada mensaje. Con el wifi apagado se ve el error.

## Fase 5: Calidad y despliegue

### 15. Responsive
```
Revisa solo los estilos y corrige lo que se vea mal en 375px, 768px y 1280px de ancho: scroll horizontal, textos cortados, tarjetas deformadas, botones muy pequeños y formularios que se salgan de la pantalla.
```
**Revisa:** con F12 en modo móvil, sin scroll horizontal y todo se puede tocar y leer.

### 16. Limpieza final
```
Revisa todo el proyecto y dime en una lista corta: console.log olvidados, imports sin usar, variables sin usar, keys faltantes y colores escritos a mano fuera de variables.css. Corrige solo eso, sin cambiar el comportamiento.
```
**Revisa:** abre F12 > Consola y navega por todas las vistas: sin errores ni advertencias.

### 17. Preparar despliegue
```
Añade la regla SPA para Netlify (public/_redirects) y para Vercel (vercel.json) según AGENTS.md. Luego ejecuta pnpm build y reporta los errores, sin corregirlos.
```
**Revisa:** el build termina sin errores. Si hay errores, pégalos tal cual al revisor.

## Despliegue y entrega (lo haces tú)
1. En la carpeta del proyecto: `git init`, `git add .`, `git commit -m "App JSONPlaceholder"`, `git branch -M main`.
2. En github.com/new crea un repositorio **público y vacío** (sin README ni .gitignore).
3. Conéctalo con tu URL real, sin `< >`: `git remote add origin https://github.com/TU-USUARIO/NOMBRE-DEL-REPO.git` y luego `git push -u origin main`.
4. En Netlify: Add new project > Import an existing project > GitHub > tu repositorio. Build command `pnpm build`. Publish directory `dist`. Quita cualquier variable de entorno vacía antes de pulsar Deploy.
5. Prueba el enlace en incógnito: recarga en `/usuarios`, entra a un detalle, crea, edita y elimina una publicación, y míralo desde el celular.
6. En Moodle: "Agregar entrega", sube el enlace de la aplicación y el del repositorio (la actividad es de carga de archivo: un `.txt` por enlace, con solo la URL completa y `https://`), "Guardar cambios" y luego "Enviar tarea". Fecha límite: domingo 11:55 p.m.
