function animarElementos() {
  document.querySelectorAll(".card, .detalle").forEach((el, i) => {
    if (el.dataset.animado === "1") return;
    el.dataset.animado = "1";

    el.style.opacity = "0";
    el.style.transform = "translateY(10px)";
    requestAnimationFrame(() => {
      setTimeout(() => {
        el.style.transition = "opacity .4s ease, transform .4s ease";
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, i * 60);
    });
  });
}

document.addEventListener("DOMContentLoaded", animarElementos);
