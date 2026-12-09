/* ==================== SEGURIDAD (ESCAPE HTML) ==================== */

const esc = (valor) => String(valor ?? '')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#39;');

/* ==================== MENSAJES DE ALERTA ==================== */

let temporizadorMensaje = null;

function mostrarMensaje(texto, tipo = 'exito') {
  const contenedor = document.getElementById('mensajes');
  if (!contenedor) return;

  contenedor.textContent = texto;
  contenedor.classList.remove('exito', 'error', 'info');
  contenedor.classList.add(tipo);

  clearTimeout(temporizadorMensaje);
  temporizadorMensaje = setTimeout(() => {
    contenedor.textContent = '';
    contenedor.classList.remove('exito', 'error', 'info');
  }, 4000);
}

function renderBadgeEstado(estado) {
  const texto = typeof estado === 'boolean' ? (estado ? 'Activo' : 'Inactivo') : String(estado ?? '');
  const normalizado = texto.toLowerCase();
  let clase = 'badge-info';
  if (['activo', 'disponible', 'matriculado'].includes(normalizado)) {
    clase = 'badge-ok';
  } else if (['inactivo', 'no disponible', 'retirado'].includes(normalizado)) {
    clase = 'badge-inactivo';
  }
  return `<span class="badge ${clase}">${esc(texto)}</span>`;
}

function actualizarContadorTab(id, valor) {
  const el = document.getElementById(id);
  if (el) el.textContent = String(valor);
}

/* ==================== APRENDICES ==================== */

function leerFormularioAprendiz() {
  const valor = (id) => document.getElementById(id)?.value.trim() ?? '';

  return {
    documento: valor('input-documento'),
    nombres: valor('input-nombres'),
    apellidos: valor('input-apellidos'),
    correo: valor('input-correo'),
    telefono: valor('input-telefono'),
    fechaNacimiento: valor('input-fechaNacimiento'),
    ciudad: valor('input-ciudad'),
    estado: valor('input-estado') || 'Activo'
  };
}

function limpiarFormularioAprendiz() {
  document.getElementById('form-aprendiz')?.reset();
}

function renderTablaAprendices(aprendices) {
  const tbody = document.getElementById('tabla-aprendices');
  if (!tbody) return;

  actualizarContadorTab('count-aprendices', aprendices.length);

  tbody.innerHTML = aprendices.map((a) => `
    <tr>
      <td>${esc(a.documento)}</td>
      <td>${esc(a.nombres)} ${esc(a.apellidos)}</td>
      <td>${esc(a.ciudad)}</td>
      <td>${renderBadgeEstado(a.estado)}</td>
      <td>
        <button type="button" class="btn-accion btn-estado" data-id="${esc(a.id)}" data-estado="${esc(a.estado)}">
          Cambiar Estado
        </button>
        <button type="button" class="btn-accion btn-eliminar" data-id="${esc(a.id)}">
          Eliminar
        </button>
      </td>
    </tr>
  `).join('');
}

/* ==================== OFERTA ACADÉMICA ==================== */

function renderTablaCursos(cursos, instructores) {
  const tbody = document.getElementById('tabla-cursos');
  if (!tbody) return;

  tbody.innerHTML = cursos.map((curso) => {
    const instructor = instructores.find((i) => String(i.id) === String(curso.instructorId));
    const nombreInstructor = instructor
      ? `${instructor.nombres} ${instructor.apellidos}`
      : 'Sin instructor';
    const intensidad = curso.intensidadHoraria ?? curso.horas ?? '';

    return `
      <tr>
        <td>${esc(curso.nombre)}</td>
        <td>${esc(curso.descripcion)}</td>
        <td>${esc(intensidad)}</td>
        <td>${esc(nombreInstructor)}</td>
        <td>${renderBadgeEstado(curso.estado)}</td>
      </tr>
    `;
  }).join('');
}

function renderTablaProgramas(programas) {
  const tbody = document.getElementById('tabla-programas');
  if (!tbody) return;

  tbody.innerHTML = programas.map((programa) => `
    <tr>
      <td>${esc(programa.nombre)}</td>
      <td>${esc(programa.codigo)}</td>
      <td>${esc(programa.nivel)}</td>
      <td>${esc(programa.duracion)}</td>
      <td>${renderBadgeEstado(programa.estado)}</td>
    </tr>
  `).join('');
}

/* ==================== MATRÍCULAS ==================== */

function llenarSelectAprendices(aprendices) {
  const select = document.getElementById('select-aprendiz');
  if (!select) return;

  select.innerHTML = '<option value="">-- Seleccione --</option>';
  aprendices.forEach((aprendiz) => {
    const option = document.createElement('option');
    option.value = aprendiz.id;
    option.textContent = `${aprendiz.nombres} ${aprendiz.apellidos}`;
    select.appendChild(option);
  });
}

function llenarSelectCursos(cursos) {
  const select = document.getElementById('select-curso');
  if (!select) return;

  select.innerHTML = '<option value="">-- Seleccione --</option>';
  cursos.forEach((curso) => {
    const option = document.createElement('option');
    option.value = curso.id;
    option.textContent = curso.nombre;
    select.appendChild(option);
  });
}

function leerFormularioMatricula() {
  return {
    aprendizId: document.getElementById('select-aprendiz')?.value ?? '',
    cursoId: document.getElementById('select-curso')?.value ?? ''
  };
}

function limpiarFormularioMatricula() {
  document.getElementById('form-matricula')?.reset();
}

/* ==================== HISTORIAL DE NOTAS ==================== */

function renderTablaCalificaciones(calificaciones, matriculas, aprendices, cursos) {
  const tbody = document.getElementById('tabla-calificaciones');
  if (!tbody) return;

  actualizarContadorTab('count-calificaciones', calificaciones.length);

  tbody.innerHTML = calificaciones.map((calificacion) => {
    const matricula = matriculas.find((m) => String(m.id) === String(calificacion.matriculaId));
    if (!matricula) return '';

    const aprendiz = aprendices.find((a) => String(a.id) === String(matricula.aprendizId));
    const curso = cursos.find((c) => String(c.id) === String(matricula.cursoId));
    const nombreAprendiz = aprendiz ? `${aprendiz.nombres} ${aprendiz.apellidos}` : 'Desconocido';
    const nombreCurso = curso ? curso.nombre : 'Desconocido';
    const nota = Number(calificacion.nota);

    return `
      <tr>
        <td>${esc(nombreAprendiz)}</td>
        <td>${esc(nombreCurso)}</td>
        <td class="${nota < 3.0 ? 'nota-baja' : ''}">${esc(calificacion.nota)}</td>
        <td>${esc(calificacion.observacion)}</td>
        <td>${esc(calificacion.fecha)}</td>
      </tr>
    `;
  }).join('');
}
