// Set this to the complete WhatsApp number in international format, digits only.
const whatsappNumber = "";

const panel = document.querySelector("#contact-panel");
const toggle = document.querySelector(".contact-toggle");
const closeButton = document.querySelector(".panel-close");
const whatsappLink = document.querySelector(".whatsapp-link");
const unavailableMessage = document.querySelector(".contact-unavailable");

if (/^[1-9]\d{7,14}$/.test(whatsappNumber)) {
  const message = encodeURIComponent("Hello ALL DAY, I'd like to learn about remote work opportunities.");
  whatsappLink.href = `https://wa.me/${whatsappNumber}?text=${message}`;
  whatsappLink.hidden = false;
  unavailableMessage.hidden = true;
}

function setContactOpen(open) {
  panel.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
}

toggle.addEventListener("click", () => setContactOpen(panel.hidden));
closeButton.addEventListener("click", () => {
  setContactOpen(false);
  toggle.focus();
});
document.querySelector("[data-open-contact]").addEventListener("click", () => {
  setContactOpen(true);
  closeButton.focus();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !panel.hidden) {
    setContactOpen(false);
    toggle.focus();
  }
});
