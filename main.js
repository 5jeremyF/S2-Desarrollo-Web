/* =====================================================
   MAIN.JS — StepStyle Tienda de Zapatos
===================================================== */
'use strict';

document.addEventListener('DOMContentLoaded', function () {
  inicializarMenu();
  inicializarFormulario();
  inicializarNavScroll();
});

/* 1. MENÚ HAMBURGUESA */
function inicializarMenu() {
  const boton = document.getElementById('menuToggle');
  const nav   = document.querySelector('.main-nav');

  if (!boton || !nav) return;

  boton.addEventListener('click', function () {
    nav.classList.toggle('open');
    boton.textContent = nav.classList.contains('open') ? '✕' : '☰';
  });

  const enlaces = document.querySelectorAll('.nav-link');
  enlaces.forEach(function (enlace) {
    enlace.addEventListener('click', function () {
      nav.classList.remove('open');
      boton.textContent = '☰';
    });
  });
}

/* 2. SELECCIÓN DE PRODUCTO */
function seleccionarProducto(nombre, precio) {
  var banner     = document.getElementById('selectedProduct');
  var spanNombre = document.getElementById('selectedName');
  var spanPrecio = document.getElementById('selectedPrice');

  if (!banner || !spanNombre || !spanPrecio) return;

  spanNombre.textContent = nombre;
  spanPrecio.textContent = precio;
  banner.style.display = 'block';

  var seccionPedido = document.getElementById('pedido');
  if (seccionPedido) {
    seccionPedido.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/* 3. VALIDACIÓN Y ENVÍO DEL FORMULARIO */
function inicializarFormulario() {
  var formulario = document.getElementById('orderForm');
  if (!formulario) return;

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    limpiarErrores();

    var formularioValido = validarFormulario();

    if (formularioValido) {
      procesarEnvio();
    } else {
      var primerError = formulario.querySelector('.input-error');
      if (primerError) primerError.focus();
    }
  });

  var campos = formulario.querySelectorAll('input, select, textarea');
  campos.forEach(function (campo) {
    campo.addEventListener('blur', function () {
      validarCampo(campo);
    });

    campo.addEventListener('input', function () {
      if (campo.classList.contains('input-error')) {
        campo.classList.remove('input-error');
        var errorEl = document.getElementById('error-' + campo.name);
        if (errorEl) errorEl.textContent = '';
      }
    });
  });
}

function validarFormulario() {
  var valido = true;

  // Nombre
  var nombre = document.getElementById('nombre');
  if (!nombre.value.trim()) {
    mostrarError('nombre', 'El nombre es obligatorio.');
    valido = false;
  } else if (nombre.value.trim().length < 3) {
    mostrarError('nombre', 'El nombre debe tener al menos 3 letras.');
    valido = false;
  } else {
    marcarOk(nombre);
  }

  // Email
  var email = document.getElementById('email');
  var regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email.value.trim()) {
    mostrarError('email', 'El correo electrónico es obligatorio.');
    valido = false;
  } else if (!regexEmail.test(email.value)) {
    mostrarError('email', 'Ingresa un correo válido. Ejemplo: juan@mail.com');
    valido = false;
  } else {
    marcarOk(email);
  }

  // Teléfono
  var telefono = document.getElementById('telefono');
  var regexTel = /^[0-9]{7,15}$/;
  if (!telefono.value.trim()) {
    mostrarError('telefono', 'El teléfono es obligatorio.');
    valido = false;
  } else if (!regexTel.test(telefono.value.trim())) {
    mostrarError('telefono', 'Solo números, entre 7 y 15 dígitos.');
    valido = false;
  } else {
    marcarOk(telefono);
  }

  // Talla
  var talla = document.getElementById('talla');
  var valorTalla = parseInt(talla.value);
  if (!talla.value) {
    mostrarError('talla', 'La talla es obligatoria.');
    valido = false;
  } else if (isNaN(valorTalla) || valorTalla < 34 || valorTalla > 48) {
    mostrarError('talla', 'La talla debe estar entre 34 y 48.');
    valido = false;
  } else {
    marcarOk(talla);
  }

  // Color
  var colores = document.querySelectorAll('input[name="color"]');
  var colorSeleccionado = false;
  colores.forEach(function (radio) {
    if (radio.checked) colorSeleccionado = true;
  });
  if (!colorSeleccionado) {
    mostrarError('color', 'Por favor selecciona un color.');
    valido = false;
  }

  // Envío
  var envio = document.getElementById('envio');
  if (!envio.value) {
    mostrarError('envio', 'Selecciona el tipo de envío.');
    valido = false;
  } else {
    marcarOk(envio);
  }

  // Dirección
  var direccion = document.getElementById('direccion');
  if (!direccion.value.trim()) {
    mostrarError('direccion', 'La dirección de entrega es obligatoria.');
    valido = false;
  } else if (direccion.value.trim().length < 10) {
    mostrarError('direccion', 'Ingresa una dirección más completa (mínimo 10 caracteres).');
    valido = false;
  } else {
    marcarOk(direccion);
  }

  // Términos
  var terminos = document.getElementById('terminos');
  if (!terminos.checked) {
    mostrarError('terminos', 'Debes aceptar los términos y condiciones.');
    valido = false;
  }

  return valido;
}

function validarCampo(campo) {
  var nombre = campo.name || campo.id;
  var camposConocidos = ['nombre','email','telefono','talla','envio','direccion'];
  if (!camposConocidos.includes(nombre)) return;

  campo.classList.remove('input-error', 'input-ok');
  var errorEl = document.getElementById('error-' + nombre);
  if (errorEl) errorEl.textContent = '';

  if (nombre === 'nombre' && campo.value.trim().length > 0 && campo.value.trim().length < 3) {
    mostrarError(nombre, 'Mínimo 3 caracteres.');
  }

  if (nombre === 'email' && campo.value.trim()) {
    var regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!regex.test(campo.value)) mostrarError(nombre, 'Formato de correo inválido.');
    else marcarOk(campo);
  }
}

function mostrarError(nombreCampo, mensaje) {
  var campo   = document.getElementById(nombreCampo) || document.querySelector('[name="' + nombreCampo + '"]');
  var errorEl = document.getElementById('error-' + nombreCampo);

  if (campo) {
    campo.classList.add('input-error');
    campo.classList.remove('input-ok');
  }
  if (errorEl) {
    errorEl.textContent = '⚠ ' + mensaje;
  }
}

function marcarOk(campo) {
  campo.classList.remove('input-error');
  campo.classList.add('input-ok');
  var errorEl = document.getElementById('error-' + (campo.name || campo.id));
  if (errorEl) errorEl.textContent = '';
}

function limpiarErrores() {
  var campos = document.querySelectorAll('.input-error, .input-ok');
  campos.forEach(function (campo) {
    campo.classList.remove('input-error', 'input-ok');
  });

  var mensajes = document.querySelectorAll('.error-msg');
  mensajes.forEach(function (msg) {
    msg.textContent = '';
  });
}

/* 4. PROCESAR ENVÍO (SIMULACIÓN) */
function procesarEnvio() {
  var boton       = document.getElementById('submitBtn');
  var textoBtn    = boton.querySelector('.btn-text');
  var cargandoBtn = boton.querySelector('.btn-loading');

  textoBtn.style.display    = 'none';
  cargandoBtn.style.display = 'inline';
  boton.disabled = true;

  setTimeout(function () {
    var nombre = document.getElementById('nombre').value.trim();
    var email  = document.getElementById('email').value.trim();
    var envio  = document.getElementById('envio');
    var textoEnvio = envio.options[envio.selectedIndex].text;

    var mensaje = '¡Gracias, ' + nombre + '! Tu pedido fue enviado a ' + email + '. Tipo de envío: ' + textoEnvio + '.';

    document.getElementById('orderForm').style.display = 'none';
    document.getElementById('selectedProduct').style.display = 'none';

    var exitoDiv = document.getElementById('successMsg');
    document.getElementById('successDetail').textContent = mensaje;
    exitoDiv.style.display = 'block';

    textoBtn.style.display    = 'inline';
    cargandoBtn.style.display = 'none';
    boton.disabled = false;
  }, 1500);
}

/* 5. REINICIAR FORMULARIO */
function reiniciarFormulario() {
  var form = document.getElementById('orderForm');

  form.reset();
  limpiarErrores();

  form.style.display = 'block';
  document.getElementById('successMsg').style.display = 'none';
  document.getElementById('selectedProduct').style.display = 'none';

  document.getElementById('pedido').scrollIntoView({ behavior: 'smooth' });
}

/* 6. EFECTO SCROLL EN EL HEADER */
function inicializarNavScroll() {
  var header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 30) {
      header.style.boxShadow = '0 4px 24px rgba(0,0,0,0.3)';
    } else {
      header.style.boxShadow = 'none';
    }
  }, { passive: true });
}