function obtenerIconoServicio(servicio = "") {
  const txt = servicio.toLowerCase();
  if (txt.includes("audio") || txt.includes("bocina") || txt.includes("subwoofer") || txt.includes("pioneer")) return "🔊";
  if (txt.includes("luz") || txt.includes("led") || txt.includes("ilumin")) return "💡";
  if (txt.includes("gps") || txt.includes("alarma") || txt.includes("seguridad")) return "🛡️";
  if (txt.includes("llave") || txt.includes("xhorse") || txt.includes("cr2032")) return "🔑";
  return "🔧";
}

function construirMensajeCita({ nombre, vehiculo, servicio, garaje = [], notas = "" }) {
  const iconoServicio = obtenerIconoServicio(servicio);
  const lineas = [
    "⚡ *MÁS VOLTAJE* · Cita",
    "━━━━━━━━━━━━━━",
    nombre ? `👤 *Cliente:* ${nombre.trim()}` : null,
    vehiculo ? `🚗 *Vehículo:* ${vehiculo.trim()}` : null,
    servicio ? `${iconoServicio} *Servicio:* ${servicio.trim()}` : null
  ].filter(Boolean);

  if (garaje.length > 0) {
    lineas.push(`🛠️ *En Mi Garaje:* ${garaje.join(", ")}`);
  }

  if (notas && notas.trim()) {
    lineas.push(`📝 *Notas:* ${notas.trim()}`);
  }

  lineas.push("━━━━━━━━━━━━━━", "¿Tienen disponibilidad para revisarlo?");

  return lineas.join("\n");
}

document.addEventListener("DOMContentLoaded", async () => {
  const selectServicio =
    document.getElementById("servicio-principal") ||
    document.getElementById("servicio") ||
    document.querySelector("select");

  const form = document.querySelector("form");
  const inputNombre = document.getElementById("nombre") || document.querySelector('input[name="nombre"]');
  const inputVehiculo = document.getElementById("vehiculo") || document.querySelector('input[name="vehiculo"]');
  const inputNotas = document.getElementById("detalles") || document.getElementById("notas") || document.querySelector("textarea");

  const servicios = typeof cargarServicios === "function"
    ? await cargarServicios()
    : (typeof SERVICIOS_RESPALDO !== "undefined" ? SERVICIOS_RESPALDO : []);

  if (selectServicio) {
    const lista = Array.isArray(servicios) ? servicios : [];
    const opciones = lista
      .map((s) => {
        const valor = s.id || s.slug || s.nombre || "";
        const texto = s.nombre || s.titulo || valor;
        if (!texto) return "";
        return `<option value="${valor}">${texto}</option>`;
      })
      .filter(Boolean);

    selectServicio.innerHTML =
      `<option value="">Selecciona un servicio...</option>` + opciones.join("");

    const params = new URLSearchParams(window.location.search);
    const preseleccion = (params.get("servicio") || params.get("id") || "").trim();
    if (preseleccion) {
      const match = Array.from(selectServicio.options).find(
        (opt) => opt.value === preseleccion || opt.textContent.trim() === preseleccion
      );
      if (match) selectServicio.value = match.value;
    }
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const servicioTexto = selectServicio
        ? (selectServicio.selectedOptions[0]?.textContent || selectServicio.value || "").trim()
        : "";

      let garajeNombres = [];
      try {
        const raw = JSON.parse(localStorage.getItem("masvoltaje_garaje")) || [];
        const ids = Array.isArray(raw) ? raw.map((x) => (typeof x === "string" ? x : x?.id)) : [];
        garajeNombres = ids
          .map((id) => servicios.find((s) => s.id === id)?.nombre || id)
          .filter(Boolean);
      } catch (_) {}

      const mensaje = construirMensajeCita({
        nombre: inputNombre?.value || "",
        vehiculo: inputVehiculo?.value || "",
        servicio: servicioTexto,
        garaje: garajeNombres,
        notas: inputNotas?.value || ""
      });

      const url = `https://wa.me/5352898406?text=${encodeURIComponent(mensaje)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }
});
