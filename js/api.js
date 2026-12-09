const API_URL = 'http://localhost:3000';

async function peticionFetch(endpoint, opciones = {}) {
  const url = `${API_URL}${endpoint}`;
  const respuesta = await fetch(url, opciones);

  if (!respuesta.ok) {
    let mensaje = 'Error en la petición';
    try {
      const cuerpo = await respuesta.json();
      mensaje = cuerpo.mensaje || mensaje;
    } catch (error) {
      // Se conserva el mensaje genérico si no hay JSON
    }
    const error = new Error(mensaje);
    error.status = respuesta.status;
    throw error;
  }

  if (respuesta.status === 204) return null;
  return respuesta.json();
}

/* ==================== APRENDICES ==================== */
async function getAprendices(incluirEliminados = false) {
  const aprendices = await peticionFetch('/aprendices');
  return incluirEliminados ? aprendices : aprendices.filter((a) => !a.eliminado);
}

async function getAprendizPorId(id) {
  return peticionFetch(`/aprendices/${id}`);
}

async function buscarAprendizPorDocumento(documento) {
  const aprendices = await peticionFetch(`/aprendices?documento=${encodeURIComponent(documento)}`);
  return aprendices.filter((a) => !a.eliminado);
}

async function crearAprendiz(datosAprendiz) {
  return peticionFetch('/aprendices', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...datosAprendiz, eliminado: false })
  });
}

async function actualizarAprendiz(id, datosAprendiz) {
  return peticionFetch(`/aprendices/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosAprendiz)
  });
}

async function actualizarEstadoAprendiz(id, nuevoEstado) {
  return peticionFetch(`/aprendices/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ estado: nuevoEstado })
  });
}

async function eliminarAprendiz(id) {
  return peticionFetch(`/aprendices/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      eliminado: true,
      fechaEliminacion: new Date().toISOString()
    })
  });
}

/* ==================== INSTRUCTORES ==================== */
async function getInstructores() {
  return peticionFetch('/instructores');
}

async function crearInstructor(datosInstructor) {
  return peticionFetch('/instructores', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosInstructor)
  });
}

async function actualizarInstructor(id, datosInstructor) {
  return peticionFetch(`/instructores/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosInstructor)
  });
}

async function eliminarInstructor(id) {
  return peticionFetch(`/instructores/${id}`, {
    method: 'DELETE'
  });
}

/* ==================== PROGRAMAS ==================== */
async function getProgramas() {
  return peticionFetch('/programas');
}

async function crearPrograma(datosPrograma) {
  return peticionFetch('/programas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosPrograma)
  });
}

async function actualizarPrograma(id, datosPrograma) {
  return peticionFetch(`/programas/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosPrograma)
  });
}

async function eliminarPrograma(id) {
  return peticionFetch(`/programas/${id}`, {
    method: 'DELETE'
  });
}

/* ==================== CURSOS ==================== */
async function getCursos() {
  return peticionFetch('/cursos');
}

async function crearCurso(datosCurso) {
  return peticionFetch('/cursos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosCurso)
  });
}

async function actualizarCurso(id, datosCurso) {
  return peticionFetch(`/cursos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosCurso)
  });
}

async function eliminarCurso(id) {
  return peticionFetch(`/cursos/${id}`, {
    method: 'DELETE'
  });
}

/* ==================== MATRÍCULAS ==================== */
async function getMatriculas() {
  return peticionFetch('/matriculas');
}

async function crearMatricula(datosMatricula) {
  return peticionFetch('/matriculas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosMatricula)
  });
}

async function actualizarMatricula(id, datosMatricula) {
  return peticionFetch(`/matriculas/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosMatricula)
  });
}

async function eliminarMatricula(id) {
  return peticionFetch(`/matriculas/${id}`, {
    method: 'DELETE'
  });
}

/* ==================== CALIFICACIONES ==================== */
async function getCalificaciones() {
  return peticionFetch('/calificaciones');
}

async function crearCalificacion(datosCalificacion) {
  return peticionFetch('/calificaciones', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosCalificacion)
  });
}

async function actualizarCalificacion(id, datosCalificacion) {
  return peticionFetch(`/calificaciones/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosCalificacion)
  });
}

async function eliminarCalificacion(id) {
  return peticionFetch(`/calificaciones/${id}`, {
    method: 'DELETE'
  });
}
