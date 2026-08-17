// ======================================================
// TARJETA DIGITAL DE CÉSAR
// Configuración de botones y menús desplegables
// ======================================================

const CONFIG = {
  whatsapp: "526561698899",
  telefono: "+526561698899",
  facebook: "https://www.facebook.com/share/1ExVXqvwUJ/",
  mensajeGeneral:
    "Hola César, quiero información y una cotización para un servicio eléctrico."
};

// Crear enlace de WhatsApp con mensaje automático
function whatsappURL(mensaje) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

// Botones principales
const mainWhatsapp = document.getElementById("mainWhatsapp");
const whatsappButton = document.getElementById("whatsappButton");
const finalWhatsapp = document.getElementById("finalWhatsapp");
const callButton = document.getElementById("callButton");
const facebookButton = document.getElementById("facebookButton");

if (mainWhatsapp) {
  mainWhatsapp.href = whatsappURL(CONFIG.mensajeGeneral);
}

if (whatsappButton) {
  whatsappButton.href = whatsappURL(CONFIG.mensajeGeneral);
}

if (finalWhatsapp) {
  finalWhatsapp.href = whatsappURL(CONFIG.mensajeGeneral);
}

if (callButton) {
  callButton.href = `tel:${CONFIG.telefono}`;
}

if (facebookButton) {
  facebookButton.href = CONFIG.facebook;
}

// Botones de cotización por tipo de servicio
document.querySelectorAll(".whatsapp-service").forEach((button) => {
  const servicio = button.dataset.service || "un servicio eléctrico";

  button.href = whatsappURL(
    `Hola César, quiero información y una cotización para ${servicio}.`
  );
});

// Menús desplegables
document.querySelectorAll(".accordion").forEach((accordion) => {
  const header = accordion.querySelector(".accordion-header");
  const content = accordion.querySelector(".accordion-content");

  if (!header || !content) return;

  header.addEventListener("click", () => {
    const isOpen = accordion.classList.contains("open");

    // Cerrar los demás menús
    document.querySelectorAll(".accordion").forEach((item) => {
      item.classList.remove("open");

      const itemContent = item.querySelector(".accordion-content");

      if (itemContent) {
        itemContent.style.maxHeight = null;
      }
    });

    // Abrir el seleccionado
    if (!isOpen) {
      accordion.classList.add("open");
      content.style.maxHeight = content.scrollHeight + "px";
    }
  });
});

// Año automático en el pie de página
const currentYear = document.getElementById("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}
