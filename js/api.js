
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

/* ==================== OFERTA ACADÉMICA ==================== */
async function getCursos() {
  return peticionFetch('/cursos');
}

async function getProgramas() {
  return peticionFetch('/programas');
}

async function getInstructores() {
  return peticionFetch('/instructores');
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

/* ==================== CALIFICACIONES ==================== */
async function getCalificaciones() {
  return peticionFetch('/calificaciones');
}