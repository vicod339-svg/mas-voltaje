document.addEventListener("DOMContentLoaded", async () => {
  const contenedor =
    document.getElementById("detalle-servicio") ||
    document.getElementById("detalle") ||
    document.querySelector("main");

  if (!contenedor) return;

  const params = new URLSearchParams(window.location.search);
  const idParam = (
    params.get("servicio") ||
    params.get("id") ||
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
      <section class="vacio">
        <p>No se encontró la información del servicio.</p>
        <a class="btn btn-primario" href="servicios.html">Volver a servicios</a>
      </section>
    `;
    return;
  }

  document.title = `${servicio.nombre} | Más Voltaje`;

  const detallesHtml = Array.isArray(servicio.detalles) && servicio.detalles.length
    ? `<ul class="detalle-lista">${servicio.detalles.map((d) => `<li>${d}</li>`).join("")}</ul>`
    : "";

  const leerGaraje = () => {
    if (typeof obtenerGaraje === "function") return obtenerGaraje();
    try {
      const raw = JSON.parse(localStorage.getItem("masvoltaje_garaje")) || [];
      return Array.isArray(raw) ? raw : [];
    } catch (e) {
      return [];
    }
  };

  const enGaraje = leerGaraje().includes(servicio.id);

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
        <h1>${servicio.nombre}</h1>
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
  if (btnGaraje) {
    btnGaraje.addEventListener("click", () => {
      const actual = leerGaraje().includes(servicio.id);
      if (actual) {
        if (typeof quitarDeGaraje === "function") {
          quitarDeGaraje(servicio.id);
        } else {
          const restantes = leerGaraje().filter((x) => x !== servicio.id);
          localStorage.setItem("masvoltaje_garaje", JSON.stringify(restantes));
        }
        btnGaraje.textContent = "Guardar en Mi Garaje";
      } else {
        if (typeof guardarEnGaraje === "function") {
          guardarEnGaraje(servicio.id);
        } else {
          const actuales = leerGaraje();
          actuales.push(servicio.id);
          localStorage.setItem("masvoltaje_garaje", JSON.stringify(actuales));
        }
        btnGaraje.textContent = "En Mi Garaje ✓";
      }
    });
  }
});
