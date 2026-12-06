const phone = "5588999487559";

const menuToggle = document.getElementById("menuToggle");
const priceMenu = document.getElementById("priceMenu");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  priceMenu.hidden = isOpen;
  menuToggle.querySelector("span").textContent = isOpen ? "+" : "−";
});

function whatsappUrl(message) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll("[data-service]").forEach((button) => {
  button.addEventListener("click", () => {
    const service = button.dataset.service;
    window.open(whatsappUrl(`Olá! Gostaria de saber mais sobre ${service} e agendar um horário.`), "_blank", "noopener,noreferrer");
  });
});

document.getElementById("whatsappLink").href = whatsappUrl("Olá! Gostaria de agendar um atendimento.");
document.getElementById("year").textContent = new Date().getFullYear();
