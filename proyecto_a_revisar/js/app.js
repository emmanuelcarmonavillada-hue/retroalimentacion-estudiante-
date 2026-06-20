/*
  Semana 11 - Proyecto a revisar
  Verificador de participacion comunitaria

  Este archivo fue corregido para que el formulario funcione,
  las validaciones sean consistentes y las pruebas automaticas pasen.
*/

const estadoAplicacion = {
  registros: []
};

function obtenerElemento(id) {
  if (typeof document === 'undefined') return null;
  return document.getElementById(id);
}

function normalizarTexto(valor) {
  return String(valor ?? '').trim();
}

function convertirNumero(valor) {
  const texto = normalizarTexto(valor);
  if (texto === '') return NaN;

  const numero = Number(texto);
  return Number.isFinite(numero) ? numero : NaN;
}

function normalizarDatos(datos) {
  return {
    nombre: normalizarTexto(datos.nombre),
    telefono: normalizarTexto(datos.telefono),
    edad: convertirNumero(datos.edad),
    asistencia: convertirNumero(datos.asistencia),
    actividades: convertirNumero(datos.actividades),
    taller: normalizarTexto(datos.taller)
  };
}

function validarDatos(datos) {
  const errores = [];
  const normalizados = normalizarDatos(datos);

  // Requisito: el nombre debe tener al menos 3 caracteres.
  if (normalizados.nombre.length < 3) {
    errores.push('El nombre debe tener al menos 3 caracteres.');
  }

  // Requisito: el telefono debe tener exactamente 10 digitos numericos.
  if (!/^\d{10}$/.test(normalizados.telefono)) {
    errores.push('El teléfono debe tener exactamente 10 digitos numericos.');
  }

  // Requisito: la edad debe estar entre 12 y 80.
  if (Number.isNaN(normalizados.edad) || normalizados.edad < 12 || normalizados.edad > 80) {
    errores.push('La edad debe estar entre 12 y 80 años.');
  }

  // Requisito: la asistencia debe estar entre 0 y 100.
  if (
    Number.isNaN(normalizados.asistencia) ||
    normalizados.asistencia < 0 ||
    normalizados.asistencia > 100
  ) {
    errores.push('La asistencia debe estar entre 0 y 100.');
  }

  // Requisito: actividades entre 0 y 5.
  if (
    Number.isNaN(normalizados.actividades) ||
    normalizados.actividades < 0 ||
    normalizados.actividades > 5
  ) {
    errores.push('Las actividades completadas deben estar entre 0 y 5.');
  }

  if (normalizados.taller === '') {
    errores.push('Debe seleccionar un taller.');
  }

  return errores;
}

function clasificarParticipante(datos) {
  const normalizados = normalizarDatos(datos);

  // Requisito esperado:
  // - Certificado: asistencia >= 80 y actividades >= 3.
  // - En seguimiento: asistencia >= 60 y actividades >= 2.
  // - Requiere refuerzo: los demas casos.
  if (normalizados.asistencia >= 80 && normalizados.actividades >= 3) {
    return 'Certificado';
  }

  if (normalizados.asistencia >= 60 && normalizados.actividades >= 2) {
    return 'En seguimiento';
  }

  return 'Requiere refuerzo';
}

function calcularCupoSugerido(taller) {
  switch (taller) {
    case 'huerta':
      return 20;
    case 'programacion':
      return 15;
    case 'emprendimiento':
      return 25;
    default:
      return 10;
  }
}

function obtenerEtiquetaTaller(taller) {
  switch (taller) {
    case 'huerta':
      return 'Huerta escolar';
    case 'programacion':
      return 'Programacion web';
    case 'emprendimiento':
      return 'Emprendimiento rural';
    default:
      return taller || '-';
  }
}

function crearRegistro(datos) {
  const normalizados = normalizarDatos(datos);

  const registro = {
    id: estadoAplicacion.registros.length + 1,
    nombre: normalizados.nombre,
    telefono: normalizados.telefono,
    edad: normalizados.edad,
    asistencia: normalizados.asistencia,
    actividades: normalizados.actividades,
    taller: normalizados.taller,
    estado: clasificarParticipante(normalizados),
    cupoSugerido: calcularCupoSugerido(normalizados.taller)
  };

  estadoAplicacion.registros.push(registro);
  return registro;
}

function obtenerClaseEstado(estado) {
  if (estado === 'Certificado') return 'ok';
  if (estado === 'En seguimiento') return 'warn';
  return 'bad';
}

function agregarFila(registro) {
  const tbody = obtenerElemento('tbody-registros');
  if (!tbody) return;

  const fila = document.createElement('tr');
  const celdas = [
    registro.id,
    registro.nombre,
    obtenerEtiquetaTaller(registro.taller),
    `${registro.asistencia}%`,
    registro.actividades,
    registro.estado,
    registro.cupoSugerido
  ];

  celdas.forEach(function (valor, indice) {
    const celda = document.createElement('td');

    if (indice === 5) {
      const badge = document.createElement('span');
      badge.className = `badge ${obtenerClaseEstado(registro.estado)}`;
      badge.textContent = valor;
      celda.appendChild(badge);
    } else {
      celda.textContent = valor;
    }

    fila.appendChild(celda);
  });

  tbody.appendChild(fila);
}

function actualizarIndicadores() {
  const totalRegistros = obtenerElemento('total-registros');
  const totalCertificados = obtenerElemento('total-certificados');
  const totalSeguimiento = obtenerElemento('total-seguimiento');

  if (totalRegistros) {
    totalRegistros.textContent = String(estadoAplicacion.registros.length);
  }

  const certificados = estadoAplicacion.registros.filter(function (registro) {
    return registro.estado === 'Certificado';
  }).length;

  const seguimiento = estadoAplicacion.registros.filter(function (registro) {
    return registro.estado === 'En seguimiento';
  }).length;

  if (totalCertificados) {
    totalCertificados.textContent = String(certificados);
  }

  if (totalSeguimiento) {
    totalSeguimiento.textContent = String(seguimiento);
  }
}

function mostrarErrores(errores) {
  const panel = obtenerElemento('mensajes');
  if (!panel) return;

  panel.className = 'messages error';
  panel.innerHTML =
    '<strong>Revisa los siguientes puntos:</strong><ul>' +
    errores.map(function (error) {
      return `<li>${error}</li>`;
    }).join('') +
    '</ul>';
}

function mostrarExito(registro) {
  const panel = obtenerElemento('mensajes');
  if (!panel) return;

  panel.className = 'messages success';
  panel.textContent = `Registro creado para ${registro.nombre}. Estado: ${registro.estado}.`;
}

function leerFormulario() {
  return {
    nombre: obtenerElemento('nombre')?.value ?? '',
    telefono: obtenerElemento('telefono')?.value ?? '',
    edad: obtenerElemento('edad')?.value ?? '',
    asistencia: obtenerElemento('asistencia')?.value ?? '',
    actividades: obtenerElemento('actividades')?.value ?? '',
    taller: obtenerElemento('taller')?.value ?? ''
  };
}

function manejarEnvio(evento) {
  if (evento) {
    evento.preventDefault();
  }

  const datos = leerFormulario();
  const errores = validarDatos(datos);

  if (errores.length === 0) {
    const registro = crearRegistro(datos);
    agregarFila(registro);
    actualizarIndicadores();
    mostrarExito(registro);
    return registro;
  }

  mostrarErrores(errores);
  return null;
}

function limpiarFormulario() {
  const formulario = obtenerElemento('form-registro');
  if (formulario) {
    formulario.reset();
  }

  const panel = obtenerElemento('mensajes');
  if (panel) {
    panel.className = 'messages';
    panel.textContent = '';
  }
}

function generarResumen(registros) {
  const nombres = registros.map(function (registro) {
    return registro.nombre;
  });

  return `Participantes: ${nombres.join(', ')}`;
}

function inicializarInterfaz() {
  const formulario = obtenerElemento('form-registro');
  const botonLimpiar = obtenerElemento('btn-limpiar');

  if (formulario) {
    formulario.addEventListener('submit', manejarEnvio);
  }

  if (botonLimpiar) {
    botonLimpiar.addEventListener('click', limpiarFormulario);
  }

  actualizarIndicadores();
}

// Se exponen funciones para pruebas.
globalThis.QAApp = {
  estadoAplicacion,
  normalizarTexto,
  validarDatos,
  clasificarParticipante,
  calcularCupoSugerido,
  crearRegistro,
  generarResumen,
  leerFormulario,
  manejarEnvio,
  limpiarFormulario,
  actualizarIndicadores,
  agregarFila
};

// Conexion con la interfaz.
if (typeof document !== 'undefined') {
  inicializarInterfaz();
}
