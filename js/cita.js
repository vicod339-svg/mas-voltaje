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
