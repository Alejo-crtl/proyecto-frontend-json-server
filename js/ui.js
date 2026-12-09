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

const valorInput = (id) => document.getElementById(id)?.value.trim() ?? '';

function setValor(id, val) {
  const el = document.getElementById(id);
  if (el) el.value = val ?? '';
}

function configurarModoFormulario({ tituloId, btnSubmitId, btnCancelarId, editando, textoCrear, textoEditar, textoBtnCrear }) {
  const titulo = document.getElementById(tituloId);
  const btnSubmit = document.getElementById(btnSubmitId);
  const btnCancelar = document.getElementById(btnCancelarId);

  if (titulo) titulo.textContent = editando ? textoEditar : textoCrear;
  if (btnSubmit) btnSubmit.textContent = editando ? 'Actualizar' : textoBtnCrear;
  if (btnCancelar) btnCancelar.classList.toggle('oculto', !editando);
}

/* ==================== APRENDICES ==================== */

function leerFormularioAprendiz() {
  return {
    id: valorInput('input-aprendiz-id'),
    documento: valorInput('input-documento'),
    nombres: valorInput('input-nombres'),
    apellidos: valorInput('input-apellidos'),
    correo: valorInput('input-correo'),
    telefono: valorInput('input-telefono'),
    fechaNacimiento: valorInput('input-fechaNacimiento'),
    ciudad: valorInput('input-ciudad'),
    estado: valorInput('input-estado') || 'Activo'
  };
}

function cargarFormularioAprendiz(aprendiz) {
  setValor('input-aprendiz-id', aprendiz.id);
  setValor('input-documento', aprendiz.documento);
  setValor('input-nombres', aprendiz.nombres);
  setValor('input-apellidos', aprendiz.apellidos);
  setValor('input-correo', aprendiz.correo);
  setValor('input-telefono', aprendiz.telefono);
  setValor('input-fechaNacimiento', aprendiz.fechaNacimiento);
  setValor('input-ciudad', aprendiz.ciudad);
  setValor('input-estado', aprendiz.estado || 'Activo');

  configurarModoFormulario({
    tituloId: 'titulo-form-aprendiz',
    btnSubmitId: 'btn-submit-aprendiz',
    btnCancelarId: 'btn-cancelar-aprendiz',
    editando: true,
    textoCrear: 'Registrar aprendiz',
    textoEditar: 'Editar aprendiz',
    textoBtnCrear: 'Registrar'
  });
}

function limpiarFormularioAprendiz() {
  document.getElementById('form-aprendiz')?.reset();
  setValor('input-aprendiz-id', '');
  configurarModoFormulario({
    tituloId: 'titulo-form-aprendiz',
    btnSubmitId: 'btn-submit-aprendiz',
    btnCancelarId: 'btn-cancelar-aprendiz',
    editando: false,
    textoCrear: 'Registrar aprendiz',
    textoEditar: 'Editar aprendiz',
    textoBtnCrear: 'Registrar'
  });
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

function actualizarContadoresTabs(conteos) {
  Object.entries(conteos).forEach(([clave, valor]) => {
    const el = document.getElementById(`count-${clave}`);
    if (el) el.textContent = String(valor);
  });
}

function renderTablaAprendices(aprendices) {
  const tbody = document.getElementById('tabla-aprendices');
  if (!tbody) return;

  tbody.innerHTML = aprendices.map((a) => `
    <tr>
      <td>${esc(a.documento)}</td>
      <td>${esc(a.nombres)} ${esc(a.apellidos)}</td>
      <td>${esc(a.correo)}</td>
      <td>${esc(a.ciudad)}</td>
      <td>${renderBadgeEstado(a.estado)}</td>
      <td>
        <button type="button" class="btn-accion btn-editar" data-id="${esc(a.id)}">Editar</button>
        <button type="button" class="btn-accion btn-estado" data-id="${esc(a.id)}" data-estado="${esc(a.estado)}">
          Cambiar Estado
        </button>
        <button type="button" class="btn-accion btn-eliminar" data-id="${esc(a.id)}">Eliminar</button>
      </td>
    </tr>
  `).join('');
}

/* ==================== INSTRUCTORES ==================== */

function leerFormularioInstructor() {
  return {
    id: valorInput('input-instructor-id'),
    documento: valorInput('input-inst-documento'),
    nombres: valorInput('input-inst-nombres'),
    apellidos: valorInput('input-inst-apellidos'),
    correo: valorInput('input-inst-correo'),
    especialidad: valorInput('input-inst-especialidad'),
    estado: valorInput('input-inst-estado') === 'true'
  };
}

function cargarFormularioInstructor(instructor) {
  setValor('input-instructor-id', instructor.id);
  setValor('input-inst-documento', instructor.documento);
  setValor('input-inst-nombres', instructor.nombres);
  setValor('input-inst-apellidos', instructor.apellidos);
  setValor('input-inst-correo', instructor.correo);
  setValor('input-inst-especialidad', instructor.especialidad);
  setValor('input-inst-estado', String(Boolean(instructor.estado)));

  configurarModoFormulario({
    tituloId: 'titulo-form-instructor',
    btnSubmitId: 'btn-submit-instructor',
    btnCancelarId: 'btn-cancelar-instructor',
    editando: true,
    textoCrear: 'Registrar instructor',
    textoEditar: 'Editar instructor',
    textoBtnCrear: 'Registrar'
  });
}

function limpiarFormularioInstructor() {
  document.getElementById('form-instructor')?.reset();
  setValor('input-instructor-id', '');
  configurarModoFormulario({
    tituloId: 'titulo-form-instructor',
    btnSubmitId: 'btn-submit-instructor',
    btnCancelarId: 'btn-cancelar-instructor',
    editando: false,
    textoCrear: 'Registrar instructor',
    textoEditar: 'Editar instructor',
    textoBtnCrear: 'Registrar'
  });
}

function renderTablaInstructores(instructores) {
  const tbody = document.getElementById('tabla-instructores');
  if (!tbody) return;

  tbody.innerHTML = instructores.map((i) => {
    const estadoTexto = typeof i.estado === 'boolean' ? (i.estado ? 'Activo' : 'Inactivo') : i.estado;
    return `
      <tr>
        <td>${esc(i.documento)}</td>
        <td>${esc(i.nombres)} ${esc(i.apellidos)}</td>
        <td>${esc(i.correo)}</td>
        <td>${esc(i.especialidad)}</td>
        <td>${renderBadgeEstado(i.estado)}</td>
        <td>
          <button type="button" class="btn-accion btn-editar" data-id="${esc(i.id)}">Editar</button>
          <button type="button" class="btn-accion btn-eliminar" data-id="${esc(i.id)}">Eliminar</button>
        </td>
      </tr>
    `;
  }).join('');
}

function llenarSelectInstructores(instructores) {
  const select = document.getElementById('select-curso-instructor');
  if (!select) return;

  const valorActual = select.value;
  select.innerHTML = '<option value="">-- Seleccione --</option>';
  instructores.forEach((inst) => {
    const option = document.createElement('option');
    option.value = inst.id;
    option.textContent = `${inst.nombres} ${inst.apellidos}`;
    select.appendChild(option);
  });
  if (valorActual) select.value = valorActual;
}

/* ==================== PROGRAMAS ==================== */

function leerFormularioPrograma() {
  return {
    id: valorInput('input-programa-id'),
    nombre: valorInput('input-prog-nombre'),
    codigo: valorInput('input-prog-codigo'),
    nivel: valorInput('input-prog-nivel'),
    duracion: Number(valorInput('input-prog-duracion')),
    estado: valorInput('input-prog-estado') === 'true'
  };
}

function cargarFormularioPrograma(programa) {
  setValor('input-programa-id', programa.id);
  setValor('input-prog-nombre', programa.nombre);
  setValor('input-prog-codigo', programa.codigo);
  setValor('input-prog-nivel', programa.nivel);
  setValor('input-prog-duracion', programa.duracion);
  setValor('input-prog-estado', String(Boolean(programa.estado)));

  configurarModoFormulario({
    tituloId: 'titulo-form-programa',
    btnSubmitId: 'btn-submit-programa',
    btnCancelarId: 'btn-cancelar-programa',
    editando: true,
    textoCrear: 'Registrar programa',
    textoEditar: 'Editar programa',
    textoBtnCrear: 'Registrar'
  });
}

function limpiarFormularioPrograma() {
  document.getElementById('form-programa')?.reset();
  setValor('input-programa-id', '');
  configurarModoFormulario({
    tituloId: 'titulo-form-programa',
    btnSubmitId: 'btn-submit-programa',
    btnCancelarId: 'btn-cancelar-programa',
    editando: false,
    textoCrear: 'Registrar programa',
    textoEditar: 'Editar programa',
    textoBtnCrear: 'Registrar'
  });
}

function renderTablaProgramas(programas) {
  const tbody = document.getElementById('tabla-programas');
  if (!tbody) return;

  tbody.innerHTML = programas.map((programa) => {
    const estadoTexto = typeof programa.estado === 'boolean'
      ? (programa.estado ? 'Activo' : 'Inactivo')
      : programa.estado;

    return `
      <tr>
        <td>${esc(programa.nombre)}</td>
        <td>${esc(programa.codigo)}</td>
        <td>${esc(programa.nivel)}</td>
        <td>${esc(programa.duracion)}</td>
        <td>${renderBadgeEstado(programa.estado)}</td>
        <td>
          <button type="button" class="btn-accion btn-editar" data-id="${esc(programa.id)}">Editar</button>
          <button type="button" class="btn-accion btn-eliminar" data-id="${esc(programa.id)}">Eliminar</button>
        </td>
      </tr>
    `;
  }).join('');
}

/* ==================== CURSOS ==================== */

function leerFormularioCurso() {
  const rawInstructorId = valorInput('select-curso-instructor');
  const instructorId = rawInstructorId && !Number.isNaN(Number(rawInstructorId))
    ? Number(rawInstructorId)
    : rawInstructorId;

  return {
    id: valorInput('input-curso-id'),
    nombre: valorInput('input-curso-nombre'),
    descripcion: valorInput('input-curso-descripcion'),
    horas: Number(valorInput('input-curso-horas')),
    instructorId,
    estado: valorInput('input-curso-estado') || 'Disponible'
  };
}

function cargarFormularioCurso(curso) {
  setValor('input-curso-id', curso.id);
  setValor('input-curso-nombre', curso.nombre);
  setValor('input-curso-descripcion', curso.descripcion);
  setValor('input-curso-horas', curso.horas ?? curso.intensidadHoraria ?? '');
  setValor('select-curso-instructor', String(curso.instructorId ?? ''));
  setValor('input-curso-estado', curso.estado || 'Disponible');

  configurarModoFormulario({
    tituloId: 'titulo-form-curso',
    btnSubmitId: 'btn-submit-curso',
    btnCancelarId: 'btn-cancelar-curso',
    editando: true,
    textoCrear: 'Registrar curso',
    textoEditar: 'Editar curso',
    textoBtnCrear: 'Registrar'
  });
}

function limpiarFormularioCurso() {
  document.getElementById('form-curso')?.reset();
  setValor('input-curso-id', '');
  configurarModoFormulario({
    tituloId: 'titulo-form-curso',
    btnSubmitId: 'btn-submit-curso',
    btnCancelarId: 'btn-cancelar-curso',
    editando: false,
    textoCrear: 'Registrar curso',
    textoEditar: 'Editar curso',
    textoBtnCrear: 'Registrar'
  });
}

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
        <td>
          <button type="button" class="btn-accion btn-editar" data-id="${esc(curso.id)}">Editar</button>
          <button type="button" class="btn-accion btn-eliminar" data-id="${esc(curso.id)}">Eliminar</button>
        </td>
      </tr>
    `;
  }).join('');
}

/* ==================== MATRÍCULAS ==================== */

function llenarSelectAprendices(aprendices) {
  const select = document.getElementById('select-aprendiz');
  if (!select) return;

  const valorActual = select.value;
  select.innerHTML = '<option value="">-- Seleccione --</option>';
  aprendices.forEach((aprendiz) => {
    const option = document.createElement('option');
    option.value = aprendiz.id;
    option.textContent = `${aprendiz.nombres} ${aprendiz.apellidos}`;
    select.appendChild(option);
  });
  if (valorActual) select.value = valorActual;
}

function llenarSelectCursos(cursos) {
  const select = document.getElementById('select-curso');
  if (!select) return;

  const valorActual = select.value;
  select.innerHTML = '<option value="">-- Seleccione --</option>';
  cursos.forEach((curso) => {
    const option = document.createElement('option');
    option.value = curso.id;
    option.textContent = curso.nombre;
    select.appendChild(option);
  });
  if (valorActual) select.value = valorActual;
}

function leerFormularioMatricula() {
  return {
    id: valorInput('input-matricula-id'),
    aprendizId: document.getElementById('select-aprendiz')?.value ?? '',
    cursoId: document.getElementById('select-curso')?.value ?? '',
    fechaMatricula: valorInput('input-matricula-fecha') || new Date().toISOString().slice(0, 10),
    estado: valorInput('input-matricula-estado') || 'Matriculado'
  };
}

function cargarFormularioMatricula(matricula) {
  setValor('input-matricula-id', matricula.id);
  setValor('select-aprendiz', String(matricula.aprendizId ?? ''));
  setValor('select-curso', String(matricula.cursoId ?? ''));
  setValor('input-matricula-fecha', matricula.fechaMatricula);
  setValor('input-matricula-estado', matricula.estado || 'Matriculado');

  configurarModoFormulario({
    tituloId: 'titulo-form-matricula',
    btnSubmitId: 'btn-submit-matricula',
    btnCancelarId: 'btn-cancelar-matricula',
    editando: true,
    textoCrear: 'Registrar matrícula',
    textoEditar: 'Editar matrícula',
    textoBtnCrear: 'Matricular'
  });
}

function limpiarFormularioMatricula() {
  document.getElementById('form-matricula')?.reset();
  setValor('input-matricula-id', '');
  setValor('input-matricula-fecha', new Date().toISOString().slice(0, 10));
  configurarModoFormulario({
    tituloId: 'titulo-form-matricula',
    btnSubmitId: 'btn-submit-matricula',
    btnCancelarId: 'btn-cancelar-matricula',
    editando: false,
    textoCrear: 'Registrar matrícula',
    textoEditar: 'Editar matrícula',
    textoBtnCrear: 'Matricular'
  });
}

function renderTablaMatriculas(matriculas, aprendices, cursos) {
  const tbody = document.getElementById('tabla-matriculas');
  if (!tbody) return;

  tbody.innerHTML = matriculas.map((m) => {
    const aprendiz = aprendices.find((a) => String(a.id) === String(m.aprendizId));
    const curso = cursos.find((c) => String(c.id) === String(m.cursoId));
    const nombreAprendiz = aprendiz ? `${aprendiz.nombres} ${aprendiz.apellidos}` : 'Desconocido';
    const nombreCurso = curso ? curso.nombre : 'Desconocido';

    return `
      <tr>
        <td>${esc(nombreAprendiz)}</td>
        <td>${esc(nombreCurso)}</td>
        <td>${esc(m.fechaMatricula)}</td>
        <td>${renderBadgeEstado(m.estado)}</td>
        <td>
          <button type="button" class="btn-accion btn-editar" data-id="${esc(m.id)}">Editar</button>
          <button type="button" class="btn-accion btn-eliminar" data-id="${esc(m.id)}">Eliminar</button>
        </td>
      </tr>
    `;
  }).join('');
}

/* ==================== CALIFICACIONES ==================== */

function llenarSelectMatriculas(matriculas, aprendices, cursos) {
  const select = document.getElementById('select-calif-matricula');
  if (!select) return;

  const valorActual = select.value;
  select.innerHTML = '<option value="">-- Seleccione --</option>';
  matriculas.forEach((m) => {
    const aprendiz = aprendices.find((a) => String(a.id) === String(m.aprendizId));
    const curso = cursos.find((c) => String(c.id) === String(m.cursoId));
    const nombreAprendiz = aprendiz ? `${aprendiz.nombres} ${aprendiz.apellidos}` : `Aprendiz #${m.aprendizId}`;
    const nombreCurso = curso ? curso.nombre : `Curso #${m.cursoId}`;

    const option = document.createElement('option');
    option.value = m.id;
    option.textContent = `${nombreAprendiz} - ${nombreCurso}`;
    select.appendChild(option);
  });
  if (valorActual) select.value = valorActual;
}

function leerFormularioCalificacion() {
  const rawMatriculaId = valorInput('select-calif-matricula');
  const matriculaId = rawMatriculaId && !Number.isNaN(Number(rawMatriculaId))
    ? Number(rawMatriculaId)
    : rawMatriculaId;

  return {
    id: valorInput('input-calificacion-id'),
    matriculaId,
    nota: Number(valorInput('input-calif-nota')),
    observacion: valorInput('input-calif-observacion'),
    fecha: valorInput('input-calif-fecha') || new Date().toISOString().slice(0, 10)
  };
}

function cargarFormularioCalificacion(calificacion) {
  setValor('input-calificacion-id', calificacion.id);
  setValor('select-calif-matricula', String(calificacion.matriculaId ?? ''));
  setValor('input-calif-nota', calificacion.nota);
  setValor('input-calif-observacion', calificacion.observacion);
  setValor('input-calif-fecha', calificacion.fecha);

  configurarModoFormulario({
    tituloId: 'titulo-form-calificacion',
    btnSubmitId: 'btn-submit-calificacion',
    btnCancelarId: 'btn-cancelar-calificacion',
    editando: true,
    textoCrear: 'Registrar calificación',
    textoEditar: 'Editar calificación',
    textoBtnCrear: 'Registrar'
  });
}

function limpiarFormularioCalificacion() {
  document.getElementById('form-calificacion')?.reset();
  setValor('input-calificacion-id', '');
  setValor('input-calif-fecha', new Date().toISOString().slice(0, 10));
  configurarModoFormulario({
    tituloId: 'titulo-form-calificacion',
    btnSubmitId: 'btn-submit-calificacion',
    btnCancelarId: 'btn-cancelar-calificacion',
    editando: false,
    textoCrear: 'Registrar calificación',
    textoEditar: 'Editar calificación',
    textoBtnCrear: 'Registrar'
  });
}

function renderTablaCalificaciones(calificaciones, matriculas, aprendices, cursos) {
  const tbody = document.getElementById('tabla-calificaciones');
  if (!tbody) return;

  tbody.innerHTML = calificaciones.map((calificacion) => {
    const matricula = matriculas.find((m) => String(m.id) === String(calificacion.matriculaId));
    const aprendiz = matricula
      ? aprendices.find((a) => String(a.id) === String(matricula.aprendizId))
      : null;
    const curso = matricula
      ? cursos.find((c) => String(c.id) === String(matricula.cursoId))
      : null;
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
        <td>
          <button type="button" class="btn-accion btn-editar" data-id="${esc(calificacion.id)}">Editar</button>
          <button type="button" class="btn-accion btn-eliminar" data-id="${esc(calificacion.id)}">Eliminar</button>
        </td>
      </tr>
    `;
  }).join('');
}
