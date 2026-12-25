document.addEventListener("DOMContentLoaded", async () => {
  const form = document.getElementById("form-cita");
  const selectServicio = document.getElementById("servicio-select");
  const garajeBox = document.getElementById("garaje-cita-box");
  const garajeConteo = document.getElementById("garaje-conteo");
  const garajeLista = document.getElementById("garaje-lista-cita");
  const incluirGarajeCheck = document.getElementById("incluir-garaje");

  if (!form || !selectServicio) return;

  const servicios = typeof cargarServicios === "function"
    ? await cargarServicios()
    : (typeof SERVICIOS_RESPALDO !== "undefined" ? SERVICIOS_RESPALDO : []);

  selectServicio.innerHTML = servicios
    .map((s) => `<option value="${s.id}">${s.nombre}</option>`)
    .join("");

  const params = new URLSearchParams(window.location.search);
  const servicioParam = (params.get("servicio") || params.get("id") || "").trim();
  if (servicioParam && servicios.some((s) => s.id === servicioParam)) {
    selectServicio.value = servicioParam;
  }

  const idsGaraje = typeof obtenerGaraje === "function" ? obtenerGaraje() : [];
  const serviciosGaraje = servicios.filter((s) => idsGaraje.includes(s.id));

  if (serviciosGaraje.length > 0 && garajeBox && garajeConteo && garajeLista) {
    garajeBox.hidden = false;
    garajeConteo.textContent = String(serviciosGaraje.length);
    garajeLista.innerHTML = serviciosGaraje.map((s) => `<li>${s.nombre}</li>`).join("");
  }

  let telefonoWa = "5352898406";
  try {
    const res = await fetch("data/mensajeria.json");
    if (res.ok) {
      const json = await res.json();
      if (json.telefono) {
        telefonoWa = String(json.telefono).replace(/\D/g, "") || telefonoWa;
      }
    }
  } catch (e) {
    // Usa el teléfono de respaldo si falla fetch en local
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = document.getElementById("nombre-cliente").value.trim();
    const vehiculo = document.getElementById("vehiculo-cliente").value.trim();
    const notas = document.getElementById("notas-cliente").value.trim();
    const servicioActual = servicios.find((s) => s.id === selectServicio.value);
    const nombreServicio = servicioActual ? servicioActual.nombre : selectServicio.value;

    const extrasGaraje = (incluirGarajeCheck && incluirGarajeCheck.checked)
      ? serviciosGaraje
          .map((s) => s.nombre)
          .filter((nombreItem) => nombreItem !== nombreServicio)
      : [];

    const lineas = [
      "Hola Más Voltaje, quiero solicitar una cita:",
      `• Nombre: ${nombre}`,
      `• Vehículo: ${vehiculo}`,
      `• Servicio principal: ${nombreServicio}`
    ];

    if (extrasGaraje.length > 0) {
      lineas.push(`• También en Mi Garaje: ${extrasGaraje.join(", ")}`);
    }

    if (notas) {
      lineas.push(`• Detalles: ${notas}`);
    }

    const url = `https://wa.me/${telefonoWa}?text=${encodeURIComponent(lineas.join("\n"))}`;
    window.open(url, "_blank", "noopener noreferrer");
  });
});
