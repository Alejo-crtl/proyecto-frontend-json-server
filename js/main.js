/* ==================== ESTADO EN MEMORIA ==================== */

const estadoApp = {
  aprendices: [],
  aprendicesTodos: [],
  instructores: [],
  programas: [],
  cursos: [],
  matriculas: [],
  calificaciones: []
};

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

function normalizarId(valor) {
  return valor !== '' && !Number.isNaN(Number(valor)) ? Number(valor) : valor;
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

function validarAprendiz(datos, idActual) {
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
  const duplicado = estadoApp.aprendices.find(
    (a) => a.documento === datos.documento && String(a.id) !== String(idActual)
  );
  if (duplicado) {
    return 'Ya existe un aprendiz registrado con ese documento.';
  }
  return null;
}

function validarInstructor(datos, idActual) {
  if (!REGEX_DOCUMENTO.test(datos.documento)) {
    return 'El documento del instructor debe tener entre 6 y 15 dígitos numéricos.';
  }
  if (datos.nombres.length < 2 || datos.apellidos.length < 2) {
    return 'Nombres y apellidos del instructor deben tener al menos 2 caracteres.';
  }
  if (!REGEX_CORREO.test(datos.correo)) {
    return 'Ingresa un correo electrónico válido para el instructor.';
  }
  if (datos.especialidad.length < 2) {
    return 'Ingresa una especialidad válida.';
  }
  const duplicado = estadoApp.instructores.find(
    (i) => i.documento === datos.documento && String(i.id) !== String(idActual)
  );
  if (duplicado) {
    return 'Ya existe un instructor registrado con ese documento.';
  }
  return null;
}

function validarPrograma(datos, idActual) {
  if (datos.nombre.length < 2 || datos.codigo.length < 2) {
    return 'Nombre y código del programa deben tener al menos 2 caracteres.';
  }
  if (Number.isNaN(datos.duracion) || datos.duracion < 1 || datos.duracion > 60) {
    return 'La duración del programa debe estar entre 1 y 60 meses.';
  }
  const duplicado = estadoApp.programas.find(
    (p) => p.codigo.toLowerCase() === datos.codigo.toLowerCase() && String(p.id) !== String(idActual)
  );
  if (duplicado) {
    return 'Ya existe un programa con ese código.';
  }
  return null;
}

function validarCurso(datos) {
  if (datos.nombre.length < 2 || datos.descripcion.length < 5) {
    return 'El nombre y la descripción del curso son demasiado cortos.';
  }
  if (Number.isNaN(datos.horas) || datos.horas < 1 || datos.horas > 1000) {
    return 'La intensidad horaria debe estar entre 1 y 1000 horas.';
  }
  if (!datos.instructorId) {
    return 'Selecciona un instructor para el curso.';
  }
  return null;
}

function validarMatricula(payload, idActual) {
  if (!payload.aprendizId || !payload.cursoId) {
    return 'Selecciona un aprendiz y un curso.';
  }
  const duplicada = estadoApp.matriculas.find(
    (m) =>
      String(m.aprendizId) === String(payload.aprendizId) &&
      String(m.cursoId) === String(payload.cursoId) &&
      String(m.id) !== String(idActual)
  );
  if (duplicada) {
    return 'Este aprendiz ya está matriculado en el curso seleccionado.';
  }
  return null;
}

/* ==================== CARGA GLOBAL ==================== */

async function cargarTodo(mostrarExito = false) {
  try {
    const [aprendicesTodos, instructores, programas, cursos, matriculas, calificaciones] =
      await Promise.all([
        getAprendices(true),
        getInstructores(),
        getProgramas(),
        getCursos(),
        getMatriculas(),
        getCalificaciones()
      ]);

    const aprendices = aprendicesTodos.filter((a) => !a.eliminado);

    estadoApp.aprendices = aprendices;
    estadoApp.aprendicesTodos = aprendicesTodos;
    estadoApp.instructores = instructores;
    estadoApp.programas = programas;
    estadoApp.cursos = cursos;
    estadoApp.matriculas = matriculas;
    estadoApp.calificaciones = calificaciones;

    renderTablaAprendices(aprendices);
    renderTablaInstructores(instructores);
    renderTablaProgramas(programas);
    renderTablaCursos(cursos, instructores);
    renderTablaMatriculas(matriculas, aprendicesTodos, cursos);
    renderTablaCalificaciones(calificaciones, matriculas, aprendicesTodos, cursos);

    llenarSelectInstructores(instructores);
    llenarSelectAprendices(aprendices);
    llenarSelectCursos(cursos);
    llenarSelectMatriculas(matriculas, aprendicesTodos, cursos);

    actualizarContadoresTabs({
      aprendices: aprendices.length,
      instructores: instructores.length,
      programas: programas.length,
      cursos: cursos.length,
      matriculas: matriculas.length,
      calificaciones: calificaciones.length
    });

    if (mostrarExito) {
      mostrarMensaje(mensajePorEstado(200), 'exito');
    }
  } catch (e) {
    mostrarMensaje(mensajePorEstado(e.status), 'error');
  }
}

/* ==================== APRENDICES ==================== */

async function manejarSubmitAprendiz(evento) {
  evento.preventDefault();

  try {
    const { id, ...datos } = leerFormularioAprendiz();
    const errorValidacion = validarAprendiz(datos, id);
    if (errorValidacion) {
      mostrarMensaje(errorValidacion, 'error');
      return;
    }

    if (id) {
      await actualizarAprendiz(id, datos);
      mostrarMensaje(mensajePorEstado(200), 'exito');
    } else {
      await crearAprendiz(datos);
      mostrarMensaje(mensajePorEstado(201), 'exito');
    }

    limpiarFormularioAprendiz();
    await cargarTodo();
  } catch (e) {
    mostrarMensaje(mensajePorEstado(e.status), 'error');
  }
}

async function manejarCambioEstado(id, estadoActual) {
  try {
    const nuevo = estadoActual === 'Activo' ? 'Inactivo' : 'Activo';
    await actualizarEstadoAprendiz(id, nuevo);
    mostrarMensaje(mensajePorEstado(200), 'exito');
    await cargarTodo();
  } catch (e) {
    mostrarMensaje(mensajePorEstado(e.status), 'error');
  }
}

async function manejarEliminarAprendiz(id) {
  if (!confirm('¿Eliminar este aprendiz?')) return;

  try {
    await eliminarAprendiz(id);
    mostrarMensaje(mensajePorEstado(200), 'exito');
    await cargarTodo();
  } catch (e) {
    mostrarMensaje(mensajePorEstado(e.status), 'error');
  }
}

/* ==================== INSTRUCTORES ==================== */

async function manejarSubmitInstructor(evento) {
  evento.preventDefault();

  try {
    const { id, ...datos } = leerFormularioInstructor();
    const errorValidacion = validarInstructor(datos, id);
    if (errorValidacion) {
      mostrarMensaje(errorValidacion, 'error');
      return;
    }

    if (id) {
      await actualizarInstructor(id, datos);
      mostrarMensaje(mensajePorEstado(200), 'exito');
    } else {
      await crearInstructor(datos);
      mostrarMensaje(mensajePorEstado(201), 'exito');
    }

    limpiarFormularioInstructor();
    await cargarTodo();
  } catch (e) {
    mostrarMensaje(mensajePorEstado(e.status), 'error');
  }
}

async function manejarEliminarInstructor(id) {
  if (!confirm('¿Eliminar este instructor?')) return;

  try {
    await eliminarInstructor(id);
    mostrarMensaje(mensajePorEstado(200), 'exito');
    await cargarTodo();
  } catch (e) {
    mostrarMensaje(mensajePorEstado(e.status), 'error');
  }
}

/* ==================== PROGRAMAS ==================== */

async function manejarSubmitPrograma(evento) {
  evento.preventDefault();

  try {
    const { id, ...datos } = leerFormularioPrograma();
    const errorValidacion = validarPrograma(datos, id);
    if (errorValidacion) {
      mostrarMensaje(errorValidacion, 'error');
      return;
    }

    if (id) {
      await actualizarPrograma(id, datos);
      mostrarMensaje(mensajePorEstado(200), 'exito');
    } else {
      await crearPrograma(datos);
      mostrarMensaje(mensajePorEstado(201), 'exito');
    }

    limpiarFormularioPrograma();
    await cargarTodo();
  } catch (e) {
    mostrarMensaje(mensajePorEstado(e.status), 'error');
  }
}

async function manejarEliminarPrograma(id) {
  if (!confirm('¿Eliminar este programa?')) return;

  try {
    await eliminarPrograma(id);
    mostrarMensaje(mensajePorEstado(200), 'exito');
    await cargarTodo();
  } catch (e) {
    mostrarMensaje(mensajePorEstado(e.status), 'error');
  }
}

/* ==================== CURSOS ==================== */

async function manejarSubmitCurso(evento) {
  evento.preventDefault();

  try {
    const { id, ...datos } = leerFormularioCurso();
    const errorValidacion = validarCurso(datos);
    if (errorValidacion) {
      mostrarMensaje(errorValidacion, 'error');
      return;
    }

    if (id) {
      await actualizarCurso(id, datos);
      mostrarMensaje(mensajePorEstado(200), 'exito');
    } else {
      await crearCurso(datos);
      mostrarMensaje(mensajePorEstado(201), 'exito');
    }

    limpiarFormularioCurso();
    await cargarTodo();
  } catch (e) {
    mostrarMensaje(mensajePorEstado(e.status), 'error');
  }
}

async function manejarEliminarCurso(id) {
  if (!confirm('¿Eliminar este curso?')) return;

  try {
    await eliminarCurso(id);
    mostrarMensaje(mensajePorEstado(200), 'exito');
    await cargarTodo();
  } catch (e) {
    mostrarMensaje(mensajePorEstado(e.status), 'error');
  }
}

/* ==================== MATRÍCULAS ==================== */

async function manejarSubmitMatricula(evento) {
  evento.preventDefault();

  try {
    const { id, aprendizId, cursoId, fechaMatricula, estado } = leerFormularioMatricula();
    const payload = {
      aprendizId: normalizarId(aprendizId),
      cursoId: normalizarId(cursoId),
      fechaMatricula,
      estado
    };

    const errorValidacion = validarMatricula(payload, id);
    if (errorValidacion) {
      mostrarMensaje(errorValidacion, 'error');
      return;
    }

    if (id) {
      await actualizarMatricula(id, payload);
      mostrarMensaje(mensajePorEstado(200), 'exito');
    } else {
      await crearMatricula(payload);
      mostrarMensaje(mensajePorEstado(201), 'exito');
    }

    limpiarFormularioMatricula();
    await cargarTodo();
  } catch (e) {
    mostrarMensaje(mensajePorEstado(e.status), 'error');
  }
}

async function manejarEliminarMatricula(id) {
  if (!confirm('¿Eliminar esta matrícula?')) return;

  try {
    await eliminarMatricula(id);
    mostrarMensaje(mensajePorEstado(200), 'exito');
    await cargarTodo();
  } catch (e) {
    mostrarMensaje(mensajePorEstado(e.status), 'error');
  }
}

/* ==================== CALIFICACIONES ==================== */

async function manejarSubmitCalificacion(evento) {
  evento.preventDefault();

  try {
    const { id, ...datos } = leerFormularioCalificacion();
    if (!datos.matriculaId || Number.isNaN(datos.nota) || !datos.observacion) {
      mostrarMensaje('Completa los campos obligatorios de la calificación.', 'error');
      return;
    }

    if (datos.nota < 0 || datos.nota > 5) {
      mostrarMensaje('La nota debe estar entre 0.0 y 5.0.', 'error');
      return;
    }

    if (id) {
      await actualizarCalificacion(id, datos);
      mostrarMensaje(mensajePorEstado(200), 'exito');
    } else {
      await crearCalificacion(datos);
      mostrarMensaje(mensajePorEstado(201), 'exito');
    }

    limpiarFormularioCalificacion();
    await cargarTodo();
  } catch (e) {
    mostrarMensaje(mensajePorEstado(e.status), 'error');
  }
}

async function manejarEliminarCalificacion(id) {
  if (!confirm('¿Eliminar esta calificación?')) return;

  try {
    await eliminarCalificacion(id);
    mostrarMensaje(mensajePorEstado(200), 'exito');
    await cargarTodo();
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
  const hoy = new Date().toISOString().slice(0, 10);
  setValor('input-matricula-fecha', hoy);
  setValor('input-calif-fecha', hoy);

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

  cargarTodo(true);

  // Formularios
  document.getElementById('form-aprendiz')?.addEventListener('submit', manejarSubmitAprendiz);
  document.getElementById('btn-cancelar-aprendiz')?.addEventListener('click', limpiarFormularioAprendiz);

  document.getElementById('form-instructor')?.addEventListener('submit', manejarSubmitInstructor);
  document.getElementById('btn-cancelar-instructor')?.addEventListener('click', limpiarFormularioInstructor);

  document.getElementById('form-programa')?.addEventListener('submit', manejarSubmitPrograma);
  document.getElementById('btn-cancelar-programa')?.addEventListener('click', limpiarFormularioPrograma);

  document.getElementById('form-curso')?.addEventListener('submit', manejarSubmitCurso);
  document.getElementById('btn-cancelar-curso')?.addEventListener('click', limpiarFormularioCurso);

  document.getElementById('form-matricula')?.addEventListener('submit', manejarSubmitMatricula);
  document.getElementById('btn-cancelar-matricula')?.addEventListener('click', limpiarFormularioMatricula);

  document.getElementById('form-calificacion')?.addEventListener('submit', manejarSubmitCalificacion);
  document.getElementById('btn-cancelar-calificacion')?.addEventListener('click', limpiarFormularioCalificacion);

  document.getElementById('btn-probar-404')?.addEventListener('click', probar404);

  // Delegación de eventos en tablas
  document.getElementById('tabla-aprendices')?.addEventListener('click', (e) => {
    const id = e.target.dataset.id;
    if (!id) return;

    if (e.target.classList.contains('btn-editar')) {
      const item = estadoApp.aprendices.find((a) => String(a.id) === String(id));
      if (item) cargarFormularioAprendiz(item);
    } else if (e.target.classList.contains('btn-estado')) {
      manejarCambioEstado(id, e.target.dataset.estado);
    } else if (e.target.classList.contains('btn-eliminar')) {
      manejarEliminarAprendiz(id);
    }
  });

  document.getElementById('tabla-instructores')?.addEventListener('click', (e) => {
    const id = e.target.dataset.id;
    if (!id) return;

    if (e.target.classList.contains('btn-editar')) {
      const item = estadoApp.instructores.find((i) => String(i.id) === String(id));
      if (item) cargarFormularioInstructor(item);
    } else if (e.target.classList.contains('btn-eliminar')) {
      manejarEliminarInstructor(id);
    }
  });

  document.getElementById('tabla-programas')?.addEventListener('click', (e) => {
    const id = e.target.dataset.id;
    if (!id) return;

    if (e.target.classList.contains('btn-editar')) {
      const item = estadoApp.programas.find((p) => String(p.id) === String(id));
      if (item) cargarFormularioPrograma(item);
    } else if (e.target.classList.contains('btn-eliminar')) {
      manejarEliminarPrograma(id);
    }
  });

  document.getElementById('tabla-cursos')?.addEventListener('click', (e) => {
    const id = e.target.dataset.id;
    if (!id) return;

    if (e.target.classList.contains('btn-editar')) {
      const item = estadoApp.cursos.find((c) => String(c.id) === String(id));
      if (item) cargarFormularioCurso(item);
    } else if (e.target.classList.contains('btn-eliminar')) {
      manejarEliminarCurso(id);
    }
  });

  document.getElementById('tabla-matriculas')?.addEventListener('click', (e) => {
    const id = e.target.dataset.id;
    if (!id) return;

    if (e.target.classList.contains('btn-editar')) {
      const item = estadoApp.matriculas.find((m) => String(m.id) === String(id));
      if (item) cargarFormularioMatricula(item);
    } else if (e.target.classList.contains('btn-eliminar')) {
      manejarEliminarMatricula(id);
    }
  });

  document.getElementById('tabla-calificaciones')?.addEventListener('click', (e) => {
    const id = e.target.dataset.id;
    if (!id) return;

    if (e.target.classList.contains('btn-editar')) {
      const item = estadoApp.calificaciones.find((c) => String(c.id) === String(id));
      if (item) cargarFormularioCalificacion(item);
    } else if (e.target.classList.contains('btn-eliminar')) {
      manejarEliminarCalificacion(id);
    }
  });
});
