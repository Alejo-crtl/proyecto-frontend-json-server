/* ==================== UTILIDAD DE CÓDIGOS HTTP ==================== */

function mensajePorEstado(status) {
  switch (status) {
    case 200:
      return '200 OK - Operación exitosa.';
    case 201:
      return '201 Created - Registro creado correctamente.';
    case 404:
      return '404 Not Found - El recurso solicitado no existe.';
    case 500:
      return '500 Internal Server Error - Error interno del servidor.';
    default:
      return 'Ocurrió un error inesperado.';
  }
}

/* ==================== VALIDACIONES ==================== */

const REGEX_DOCUMENTO = /^\d{6,15}$/;
const REGEX_TELEFONO = /^\d{7,15}$/;
const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function calcularEdad(fechaStr) {
  if (!fechaStr) return null;
  const nacimiento = new Date(`${fechaStr}T00:00:00`);
  if (Number.isNaN(nacimiento.getTime())) return null;

  const hoy = new Date();
  let edad = hoy.getFullYear() - nacimiento.getFullYear();
  const mes = hoy.getMonth() - nacimiento.getMonth();
  if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
    edad -= 1;
  }
  return edad;
}

function validarAprendiz(datos) {
  if (!REGEX_DOCUMENTO.test(datos.documento)) {
    return 'El documento debe contener solo números (entre 6 y 15 dígitos).';
  }
  if (datos.nombres.length < 2 || datos.apellidos.length < 2) {
    return 'Nombres y apellidos deben tener al menos 2 caracteres.';
  }
  if (!REGEX_CORREO.test(datos.correo)) {
    return 'Ingresa un correo electrónico válido.';
  }
  if (!REGEX_TELEFONO.test(datos.telefono)) {
    return 'El teléfono debe contener solo números (entre 7 y 15 dígitos).';
  }
  const edad = calcularEdad(datos.fechaNacimiento);
  if (edad === null || edad < 0) {
    return 'La fecha de nacimiento no puede ser futura.';
  }
  if (edad < 14 || edad > 100) {
    return `La edad del aprendiz debe estar entre 14 y 100 años (calculada: ${edad} años).`;
  }
  if (datos.ciudad.length < 2) {
    return 'Ingresa una ciudad válida.';
  }
  return null;
}

/* ==================== APRENDICES ==================== */

async function cargarAprendices(mostrarExito = false) {
  try {
    const aprendices = await getAprendices();
    renderTablaAprendices(aprendices);
    if (mostrarExito) {
      mostrarMensaje(mensajePorEstado(200), 'exito');
    }
  } catch (e) {
    mostrarMensaje(mensajePorEstado(e.status), 'error');
  }
}

async function manejarRegistroAprendiz(evento) {
  evento.preventDefault();

  try {
    const datos = leerFormularioAprendiz();
    const errorValidacion = validarAprendiz(datos);
    if (errorValidacion) {
      mostrarMensaje(errorValidacion, 'error');
      return;
    }

    const existentes = await buscarAprendizPorDocumento(datos.documento);
    if (existentes.length > 0) {
      mostrarMensaje('El documento ya está registrado.', 'error');
      return;
    }

    await crearAprendiz(datos);
    mostrarMensaje(mensajePorEstado(201), 'exito');
    limpiarFormularioAprendiz();
    await cargarAprendices();
    await cargarDatosParaMatricula();
  } catch (e) {
    mostrarMensaje(mensajePorEstado(e.status), 'error');
  }
}

async function manejarCambioEstado(id, estadoActual) {
  try {
    const nuevo = estadoActual === 'Activo' ? 'Inactivo' : 'Activo';
    await actualizarEstadoAprendiz(id, nuevo);
    mostrarMensaje(mensajePorEstado(200), 'exito');
    await cargarAprendices();
  } catch (e) {
    mostrarMensaje(mensajePorEstado(e.status), 'error');
  }
}

async function manejarEliminarAprendiz(id) {
  if (!confirm('¿Eliminar este aprendiz?')) return;

  try {
    await eliminarAprendiz(id);
    mostrarMensaje(mensajePorEstado(200), 'exito');
    await cargarAprendices();
    await cargarDatosParaMatricula();
  } catch (e) {
    mostrarMensaje(mensajePorEstado(e.status), 'error');
  }
}

/* ==================== OFERTA ACADÉMICA ==================== */

async function cargarOfertaAcademica() {
  try {
    const [cursos, programas, instructores] = await Promise.all([
      getCursos(),
      getProgramas(),
      getInstructores()
    ]);
    renderTablaCursos(cursos, instructores);
    renderTablaProgramas(programas);
    actualizarContadorTab('count-oferta', cursos.length + programas.length);
  } catch (e) {
    mostrarMensaje(mensajePorEstado(e.status), 'error');
  }
}

/* ==================== MATRÍCULAS ==================== */

async function cargarDatosParaMatricula() {
  try {
    const [aprendices, cursos] = await Promise.all([
      getAprendices(),
      getCursos()
    ]);
    llenarSelectAprendices(aprendices);
    llenarSelectCursos(cursos);
  } catch (e) {
    mostrarMensaje(mensajePorEstado(e.status), 'error');
  }
}

async function manejarRegistroMatricula(evento) {
  evento.preventDefault();

  try {
    const datos = leerFormularioMatricula();
    if (!datos.aprendizId || !datos.cursoId) {
      mostrarMensaje('Selecciona un aprendiz y un curso.', 'error');
      return;
    }

    const aprendizId = Number.isNaN(Number(datos.aprendizId))
      ? datos.aprendizId
      : Number(datos.aprendizId);
    const cursoId = Number.isNaN(Number(datos.cursoId))
      ? datos.cursoId
      : Number(datos.cursoId);

    const matriculas = await getMatriculas();
    const duplicada = matriculas.some(
      (m) => String(m.aprendizId) === String(aprendizId) && String(m.cursoId) === String(cursoId)
    );
    if (duplicada) {
      mostrarMensaje('Este aprendiz ya está matriculado en el curso seleccionado.', 'error');
      return;
    }

    await crearMatricula({
      aprendizId,
      cursoId,
      fechaMatricula: new Date().toISOString().slice(0, 10),
      estado: 'Matriculado'
    });
    mostrarMensaje(mensajePorEstado(201), 'exito');
    limpiarFormularioMatricula();
  } catch (e) {
    mostrarMensaje(mensajePorEstado(e.status), 'error');
  }
}

/* ==================== HISTORIAL DE NOTAS ==================== */

async function cargarCalificaciones() {
  try {
    const [calificaciones, matriculas, aprendices, cursos] = await Promise.all([
      getCalificaciones(),
      getMatriculas(),
      getAprendices(true),
      getCursos()
    ]);
    renderTablaCalificaciones(calificaciones, matriculas, aprendices, cursos);
  } catch (e) {
    mostrarMensaje(mensajePorEstado(e.status), 'error');
  }
}

/* ==================== PRUEBA CONTROLADA DE 404 (Fase 5) ==================== */

async function probar404() {
  try {
    await getAprendizPorId(99999);
    mostrarMensaje('La consulta no falló (revisar servidor).', 'info');
  } catch (e) {
    mostrarMensaje(
      `No se encontró el aprendiz solicitado (HTTP ${e.status ?? 'sin red'}).`,
      'error'
    );
  }
}

/* ==================== INICIALIZACIÓN ==================== */

document.addEventListener('DOMContentLoaded', () => {
  // Navegación por pestañas
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('activo'));
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('activo'));
      btn.classList.add('activo');
      document.getElementById(targetId)?.classList.add('activo');
    });
  });

  cargarAprendices(true);
  cargarOfertaAcademica();
  cargarDatosParaMatricula();
  cargarCalificaciones();

  document
    .getElementById('form-aprendiz')
    ?.addEventListener('submit', manejarRegistroAprendiz);

  document
    .getElementById('form-matricula')
    ?.addEventListener('submit', manejarRegistroMatricula);

  document
    .getElementById('btn-probar-404')
    ?.addEventListener('click', probar404);

  document
    .getElementById('tabla-aprendices')
    ?.addEventListener('click', (e) => {
      const id = e.target.dataset.id;
      if (!id) return;

      if (e.target.classList.contains('btn-estado')) {
        manejarCambioEstado(id, e.target.dataset.estado);
      }

      if (e.target.classList.contains('btn-eliminar')) {
        manejarEliminarAprendiz(id);
      }
    });
});
