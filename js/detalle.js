

document.addEventListener("DOMContentLoaded", async () => {
  const contenedor =
    document.getElementById("detalle") ||
    document.getElementById("servicio-detalle") ||
    document.querySelector(".detalle-contenedor") ||
    document.querySelector("main");

  if (!contenedor) return;

  const params = new URLSearchParams(window.location.search);
  const idParam = (
    params.get("id") ||
    params.get("servicio") ||
    params.get("slug") ||
    ""
  ).trim();

  const servicios = typeof cargarServicios === "function"
    ? await cargarServicios()
    : (typeof SERVICIOS_RESPALDO !== "undefined" ? SERVICIOS_RESPALDO : []);

  const servicio =
    servicios.find((item) => item.id === idParam) ||
    servicios[0];

  if (!servicio) {
    contenedor.innerHTML = `
      <div class="vacio">
        <p>No se encontró la información del servicio.</p>
        <a class="btn btn-primario" href="servicios.html">Volver a servicios</a>
      </div>
    `;
    return;
  }

  document.title = `${servicio.nombre} | Más Voltaje`;

  const detallesHtml = Array.isArray(servicio.detalles) && servicio.detalles.length
    ? `<ul>${servicio.detalles.map((d) => `<li>${d}</li>`).join("")}</ul>`
    : "";

  const enGaraje = typeof obtenerGaraje === "function"
    ? obtenerGaraje().includes(servicio.id)
    : false;

  const textoWa = encodeURIComponent(
    `Hola Más Voltaje, quiero consultar por el servicio: ${servicio.nombre}.`
  );

  contenedor.innerHTML = `
    <article class="detalle">
      <img
        src="${servicio.imagen}"
        alt="${servicio.nombre}"
        onerror="this.src='img/logo.jpg'"
      >
      <div class="detalle-info">
        <span class="categoria">${servicio.categoria || "Servicio"}</span>
        <h2>${servicio.nombre}</h2>
        <p>${servicio.descripcion || servicio.resumen || ""}</p>
        ${detallesHtml}
        <div class="acciones">
          <a class="btn btn-primario" href="cita.html?servicio=${encodeURIComponent(servicio.id)}">
            Agendar cita
          </a>
          <a class="btn btn-secundario" href="https://wa.me/5352898406?text=${textoWa}" target="_blank" rel="noopener noreferrer">
            Consultar por WhatsApp
          </a>
          <button type="button" class="btn btn-secundario" id="btn-garaje-detalle">
            ${enGaraje ? "En Mi Garaje ✓" : "Guardar en Mi Garaje"}
          </button>
        </div>
        <a class="caso-link" href="servicios.html">← Volver a todos los servicios</a>
      </div>
    </article>
  `;

  const btnGaraje = document.getElementById("btn-garaje-detalle");
  if (btnGaraje && typeof guardarEnGaraje === "function" && typeof quitarDeGaraje === "function") {
    btnGaraje.addEventListener("click", () => {
      const actual = obtenerGaraje().includes(servicio.id);
      if (actual) {
        quitarDeGaraje(servicio.id);
        btnGaraje.textContent = "Guardar en Mi Garaje";
      } else {
        guardarEnGaraje(servicio.id);
        btnGaraje.textContent = "En Mi Garaje ✓";
      }
    });
  }
});
