document.addEventListener("DOMContentLoaded", async () => {
  const contenedor =
    document.getElementById("lista-garaje") ||
    document.getElementById("garaje-lista") ||
    document.getElementById("mi-garaje") ||
    document.getElementById("garaje") ||
    document.querySelector(".grid");

  if (!contenedor) return;

  const servicios = typeof cargarServicios === "function"
    ? await cargarServicios()
    : (typeof SERVICIOS_RESPALDO !== "undefined" ? SERVICIOS_RESPALDO : []);

  function leerIdsGaraje() {
    let raw = [];
    if (typeof obtenerGaraje === "function") {
      raw = obtenerGaraje();
    } else {
      try {
        raw = JSON.parse(localStorage.getItem("masvoltaje_garaje")) || [];
      } catch (e) {
        raw = [];
      }
    }

    if (!Array.isArray(raw)) return [];
    return raw
      .map((item) => (typeof item === "string" ? item : item && item.id))
      .filter(Boolean);
  }

  function renderizar() {
    const ids = leerIdsGaraje();
    const guardados = ids
      .map((id) => servicios.find((s) => s.id === id))
      .filter(Boolean);

    if (guardados.length === 0) {
      contenedor.innerHTML = `
        <div class="vacio">
          <p>Aún no tienes servicios guardados en Mi Garaje.</p>
          <a class="btn btn-primario" href="servicios.html">Explorar servicios</a>
        </div>
      `;
      return;
    }

    contenedor.innerHTML = guardados
      .map(
        (servicio) => `
          <article class="card">
            <img
              src="${servicio.imagen}"
              alt="${servicio.nombre}"
              onerror="this.src='img/logo.jpg'"
            >
            <span class="categoria">${servicio.categoria || "Servicio"}</span>
            <h3>${servicio.nombre}</h3>
            <p>${servicio.resumen || servicio.descripcion || ""}</p>
            <div class="acciones">
              <a class="btn btn-primario" href="servicio.html?id=${encodeURIComponent(servicio.id)}">Ver detalle</a>
              <a class="btn btn-secundario" href="cita.html?servicio=${encodeURIComponent(servicio.id)}">Pedir cita</a>
              <button type="button" class="btn btn-secundario btn-quitar" data-id="${servicio.id}">Quitar</button>
            </div>
          </article>
        `
      )
      .join("");

    contenedor.querySelectorAll(".btn-quitar").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        if (typeof quitarDeGaraje === "function") {
          quitarDeGaraje(id);
        } else {
          const restantes = leerIdsGaraje().filter((item) => item !== id);
          localStorage.setItem("masvoltaje_garaje", JSON.stringify(restantes));
        }
        renderizar();
      });
    });
  }

  renderizar();
});
