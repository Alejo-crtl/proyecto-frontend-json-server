# Proyecto Frontend - Consumo de API REST con json-server

Cliente web (HTML, CSS, JavaScript) que consume una API REST simulada con json-server.

## Colecciones (CRUD Completo)
Todas las colecciones cuentan con operaciones completas de **Crear (`POST`)**, **Listar (`GET`)**, **Editar/Actualizar (`PATCH`)** y **Eliminar (`DELETE` / borrado lógico en aprendices)**:
- `aprendices` (crear, listar, editar, cambiar estado, eliminar)
- `instructores` (crear, listar, editar, eliminar)
- `programas` (crear, listar, editar, eliminar)
- `cursos` (crear, listar, editar, eliminar)
- `matriculas` (crear, listar, editar, eliminar)
- `calificaciones` (crear, listar, editar, eliminar)

## Cómo ejecutar

1. `npm install`
2. `npm run server` (json-server en http://localhost:3000)
3. Abrir `index.html` con Live Server.

## Estructura
- `css/styles.css` — presentación
- `js/api.js` — comunicación con el servidor
- `js/ui.js` — manipulación del DOM
- `js/main.js` — orquestación
- `index.html` — vista
- `db.json` — persistencia

## Capturas y Evidencias

### 1. Aplicación Cliente en Ejecución (Navegador)
Interfaz web consumiendo la API REST de `json-server` con retroalimentación HTTP (`200 OK`) y listado de aprendices, oferta académica, matrículas e historial de notas:

![Aplicación cliente en el navegador](capturas/cliente-web.png)

### 2. Logs de Actividad del Servidor (`json-server` en puerto 3000)
Registro en consola de las peticiones `GET`, `POST`, `PATCH` y la prueba controlada de `404 Not Found`:

![Logs del servidor json-server](capturas/logs-servidor.png)

### 3. Persistencia Verificada en `db.json`
Confirmación de que los registros creados (`POST`) y modificados (`PATCH`) desde el cliente se persisten correctamente en `db.json`:

![Persistencia en db.json](capturas/persistencia-db.png)