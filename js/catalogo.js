document.addEventListener("DOMContentLoaded", async () => {
  const filtrosEl = document.getElementById("filtros");
  const buscadorEl = document.getElementById("buscar-servicio");
  const listaEl = document.getElementById("lista-servicios");

  if (!listaEl) return;

  const servicios = typeof cargarServicios === "function"
    ? await cargarServicios()
    : (typeof SERVICIOS_RESPALDO !== "undefined" ? SERVICIOS_RESPALDO : []);

  const normalizar = (txt = "") =>
    txt.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

  const categoriasUnicas = Array.from(
    new Set(servicios.map((s) => (s.categoria || "General").trim()))
  );
  const categorias = ["Todos", ...categoriasUnicas];

  let categoriaActiva = "Todos";
  let textoBusqueda = "";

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
    return raw.map((item) => (typeof item === "string" ? item : item && item.id)).filter(Boolean);
  }

  function renderFiltros() {
    if (!filtrosEl) return;
    filtrosEl.innerHTML = categorias
      .map((cat) => {
        const activa = cat === categoriaActiva ? "activo" : "";
        return `<button type="button" class="filtro-btn ${activa}" data-cat="${cat}">${cat}</button>`;
      })
      .join("");

    filtrosEl.querySelectorAll(".filtro-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        categoriaActiva = btn.dataset.cat || "Todos";
        renderFiltros();
        renderServicios();
      });
    });
  }

  function filtrarServicios() {
    const q = normalizar(textoBusqueda);
    const cat = normalizar(categoriaActiva);

    return servicios.filter((s) => {
      const coincideCat = cat === "todos" || normalizar(s.categoria || "General") === cat;
      if (!coincideCat) return false;
      if (!q) return true;

      const bolsa = [
        s.nombre,
        s.categoria,
        s.resumen,
        s.descripcion,
        ...(Array.isArray(s.detalles) ? s.detalles : [])
      ].join(" ");

      return normalizar(bolsa).includes(q);
    });
  }

  function renderServicios() {
    const filtrados = filtrarServicios();
    const idsGaraje = leerIdsGaraje();

    if (filtrados.length === 0) {
      listaEl.innerHTML = `
        <div class="vacio">
          <p>No hay servicios que coincidan con ese filtro.</p>
          <button type="button" class="btn btn-secundario" id="limpiar-filtros">Mostrar todos</button>
        </div>
      `;
      const btnLimpiar = document.getElementById("limpiar-filtros");
      if (btnLimpiar) {
        btnLimpiar.addEventListener("click", () => {
          categoriaActiva = "Todos";
          textoBusqueda = "";
          if (buscadorEl) buscadorEl.value = "";
          renderFiltros();
          renderServicios();
        });
      }
      return;
    }

    listaEl.innerHTML = filtrados
      .map((servicio) => {
        const guardado = idsGaraje.includes(servicio.id);
        return `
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
              <button type="button" class="btn btn-secundario btn-guardar" data-id="${servicio.id}">
                ${guardado ? "En Mi Garaje ✓" : "Guardar"}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    listaEl.querySelectorAll(".btn-guardar").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        const yaEsta = leerIdsGaraje().includes(id);

        if (yaEsta) {
          if (typeof quitarDeGaraje === "function") {
            quitarDeGaraje(id);
          } else {
            const restantes = leerIdsGaraje().filter((x) => x !== id);
            localStorage.setItem("masvoltaje_garaje", JSON.stringify(restantes));
          }
        } else {
          if (typeof guardarEnGaraje === "function") {
            guardarEnGaraje(id);
          } else {
            const actuales = leerIdsGaraje();
            actuales.push(id);
            localStorage.setItem("masvoltaje_garaje", JSON.stringify(actuales));
          }
        }
        renderServicios();
      });
    });
  }

  if (buscadorEl) {
    buscadorEl.addEventListener("input", () => {
      textoBusqueda = buscadorEl.value;
      renderServicios();
    });
  }

  renderFiltros();
  renderServicios();
});
