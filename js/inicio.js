document.addEventListener("DOMContentLoaded", async () => {
  const servicios = await cargarServicios();
  const cont = document.getElementById("destacados");

  cont.innerHTML = servicios.slice(0, 6).map(s => `
    <article class="card">
      <img src="${s.imagen}" alt="${s.nombre}">
      <div class="card-body">
        <span class="categoria">${s.categoria}</span>
        <h3>${s.nombre}</h3>
        <p>${s.descripcion}</p>
        <div class="acciones-card">
          <a class="btn-ver" href="servicio.html?id=${s.id}">Ver detalle</a>
        </div>
      </div>
    </article>
  `).join("");

  if (typeof animarElementos === "function") animarElementos();
  await cargarContacto();
});
