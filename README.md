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

## Validaciones Implementadas
- **Aprendices**: edad entre **14 y 100 años** (no se permiten fechas futuras), documento numérico (6 a 15 dígitos) sin duplicados, teléfono numérico (7 a 15 dígitos), correo electrónico válido y longitud mínima en nombres, apellidos y ciudad.
- **Instructores**: documento numérico sin duplicados, correo electrónico válido y campos obligatorios con longitud mínima.
- **Programas**: código único (sin duplicados) y duración entre 1 y 60 meses.
- **Cursos**: intensidad horaria entre 1 y 1000 horas e instructor asignado obligatorio.
- **Matrículas**: control de duplicados para evitar matricular al mismo aprendiz dos veces en el mismo curso.
- **Calificaciones**: nota obligatoria en el rango de `0.0` a `5.0`.

### ¿Por qué se validan las edades de los aprendices?
La validación de la fecha de nacimiento (rango de **14 a 100 años** y rechazo de fechas futuras) se implementa por tres razones clave:
1. **Reglas de negocio académicas**: en programas de formación técnica y tecnológica (como el SENA o instituciones educativas similares), la edad mínima de ingreso suele ser de 14 años; registrar menores fuera de este umbral no corresponde al dominio real del sistema.
2. **Integridad y calidad de los datos**: evita errores de digitación frecuentes (como ingresar el año actual, fechas futuras o años imposibles como `1900`), garantizando que la base de datos (`db.json`) almacene registros coherentes y confiables.
3. **Prevención de fallos en reportes y consultas**: contar con fechas de nacimiento válidas permite calcular edades reales sin inconsistencias en futuras estadísticas o filtros académicos.

## Interfaz y Diseño Responsivo
- **Navegación por pestañas con contadores** en tiempo real para mostrar un módulo a la vez sin sobrecargar visualmente al usuario.
- **Formularios compactos en cuadrícula (`form-grid`)** que aprovechan el ancho disponible y reducen espacios en blanco innecesarios.
- **Badges de estado** diferenciados por color y **tablas responsivas** con desplazamiento horizontal en pantallas pequeñas, adaptándose a escritorio, tablet y móvil.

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