# Proyecto Frontend - Consumo de API REST con json-server

Cliente web (HTML, CSS, JavaScript) que consume una API REST simulada con json-server.

## Colecciones y Funcionalidades (Rúbricas)
- **Gestión de Aprendices (`GET`, `POST`, `PATCH`, `DELETE` lógico)**: tabla con documento, nombre completo, ciudad y estado; registro validando documento único; alternar estado `Activo`/`Inactivo`; eliminación previa confirmación.
- **Oferta Académica (`GET`)**: visualización de cursos (intensidad horaria e instructor) y programas (duración).
- **Proceso de Matrícula (`POST`)**: formulario con listas desplegables dinámicas de aprendices y cursos, evitando matrículas duplicadas.
- **Historial de Notas (`GET`)**: listado de calificaciones con resaltado de notas bajas (`< 3.0`).

## Validaciones Implementadas
- **Aprendices**: edad entre **14 y 100 años** (no se permiten fechas futuras), documento numérico (6 a 15 dígitos) sin duplicados, teléfono numérico (7 a 15 dígitos), correo electrónico válido y longitud mínima en nombres, apellidos y ciudad.
- **Matrículas**: evita matricular al mismo aprendiz dos veces en el mismo curso.

### ¿Por qué se validan las edades de los aprendices?
1. **Reglas de negocio académicas**: en programas de formación técnica y tecnológica (como el SENA), la edad mínima de ingreso suele ser de 14 años.
2. **Integridad y calidad de los datos**: evita errores de digitación (fechas futuras, año actual o edades imposibles) en `db.json`.
3. **Consistencia en reportes**: garantiza cálculos de edad reales y confiables.

## Interfaz y Diseño Responsivo
- **Navegación por pestañas con contadores** para mostrar cada módulo sin sobrecargar visualmente al usuario.
- **Formularios compactos en cuadrícula (`form-grid`)**, **badges de estado** y **tablas responsivas** adaptadas a escritorio, tablet y móvil.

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