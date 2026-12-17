const form = document.getElementById("form-consulta");
const nombreInput = document.getElementById("nombre");
const emailInput = document.getElementById("email");
const mensajeInput = document.getElementById("mensaje");

const errorNombre = document.getElementById("error-nombre");
const errorEmail = document.getElementById("error-email");
const errorMensaje = document.getElementById("error-mensaje");
const estadoEnvio = document.getElementById("estado-envio");

function limpiarMensajes() {
  errorNombre.textContent = "";
  errorEmail.textContent = "";
  errorMensaje.textContent = "";
  estadoEnvio.textContent = "";
}

function validarFormulario() {
  limpiarMensajes();
  let valido = true;

  const nombre = nombreInput.value.trim();
  const email = emailInput.value.trim();
  const mensaje = mensajeInput.value.trim();

  if (nombre.length < 2 || nombre.length > 80) {
    errorNombre.textContent = "Ingresa un nombre válido (entre 2 y 80 caracteres).";
    valido = false;
  }

  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!email || email.length > 120 || !emailValido) {
    errorEmail.textContent = "Ingresa un correo electrónico válido.";
    valido = false;
  }

  if (mensaje.length < 10 || mensaje.length > 500) {
    errorMensaje.textContent = "El mensaje debe tener entre 10 y 500 caracteres.";
    valido = false;
  }

  return valido;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!validarFormulario()) {
    estadoEnvio.textContent = "";
    return;
  }

  // Demostración local: no envía datos sensibles a servidores externos.
  estadoEnvio.textContent =
    "Validación correcta en cliente (simulación local sin envío externo).";
  form.reset();
});