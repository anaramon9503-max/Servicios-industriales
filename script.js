// ======================================================
// DATOS DE CÉSAR
// Cambia únicamente estos valores.
// ======================================================

const CONFIG = {
  // México: usa 52 + número a 10 dígitos, SIN +, espacios ni guiones.
  whatsapp: "526561698899",

  // Número para llamadas. Ejemplo: +526561234567
  telefono: "+526561698899",

  // Pega aquí el enlace completo de Google Maps.
  ubicacion: "https://maps.google.com",

  // Pega aquí la página de Facebook.
  facebook: "https://www.facebook.com/share/1ExVXqvwUJ/",

  mensajeGeneral:
    "Hola César, quiero información y una cotización para un servicio eléctrico."
};

function whatsappURL(mensaje) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

document.getElementById("mainWhatsapp").href =
  whatsappURL(CONFIG.mensajeGeneral);

document.getElementById("whatsappButton").href =
  whatsappURL(CONFIG.mensajeGeneral);

document.getElementById("finalWhatsapp").href =
  whatsappURL(CONFIG.mensajeGeneral);

document.getElementById("callButton").href =
  `tel:${CONFIG.telefono}`;

document.getElementById("locationButton").href =
  CONFIG.ubicacion;

document.getElementById("facebookButton").href =
  CONFIG.facebook;

document.querySelectorAll(".whatsapp-service").forEach((button) => {
  const servicio = button.dataset.service;

  button.href = whatsappURL(
    `Hola César, quiero información y una cotización para ${servicio}.`
  );
});

document.getElementById("currentYear").textContent =
  new Date().getFullYear();
