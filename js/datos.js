const SERVICIOS_RESPALDO = [
  {
    id: "audio-bocinas-subwoofers",
    nombre: "Audio, bocinas y subwoofers",
    categoria: "Audio",
    imagen: "img/audio-bocinas-subwoofers.jpg",
    resumen: "Montaje, ajuste y organización de sistemas de sonido, cajas turbo y amplificación.",
    descripcion: "Instalación limpia y calibración de sistemas de audio automotriz (incluyendo equipos Pioneer), subwoofers, cajas turbo, bocinas y ordenamiento de cableado en taller.",
    detalles: [
      "Montaje de amplificadores, bocinas y subwoofers",
      "Rescate y organización de cableado",
      "Cajas turbo a medida"
    ],
    destacado: true
  },
  {
    id: "cielo-estrellado",
    nombre: "Cielo estrellado",
    categoria: "Iluminación",
    imagen: "img/cielo-estrellado.jpg",
    resumen: "Iluminación de techo con fibra óptica para un interior personalizado.",
    descripcion: "Instalación de cielo estrellado con acabado limpio y distribución uniforme de puntos de luz.",
    detalles: [
      "Fibra óptica de alta durabilidad",
      "Acabado integrado al tapizado",
      "Opciones de color y efectos"
    ],
    destacado: false
  },
  {
    id: "luces-carretera-led",
    nombre: "Luces de carretera LED",
    categoria: "Iluminación",
    imagen: "img/luces-carretera-led.jpg",
    resumen: "Cambio de halógenas por LED de alta intensidad con revisión y medición.",
    descripcion: "Sustitución de bombillas halógenas por iluminación LED de alta intensidad para mejorar visibilidad nocturna, con verificación lumínica en taller.",
    detalles: [
      "LED de alta intensidad",
      "Medición y comprobación de enfoque",
      "Instalación segura sin dañar el ramal"
    ],
    destacado: true
  },
  {
    id: "llaves-chip",
    nombre: "Llaves con chip",
    categoria: "Seguridad",
    imagen: "img/llaves-chip.jpg",
    resumen: "Generación y duplicado de llaves con equipos Xhorse y Autel.",
    descripcion: "Corte, programación y duplicado de llaves automotrices con chip y controles para múltiples marcas y modelos (como Kia y Hyundai).",
    detalles: [
      "Corte automatizado con equipo Xhorse",
      "Programación electrónica con Autel",
      "Duplicados y generación desde cero"
    ],
    destacado: true
  },
  {
    id: "apertura-auto-cerrado",
    nombre: "Apertura de auto cerrado",
    categoria: "Seguridad",
    imagen: "img/apertura-auto-cerrado.jpg",
    resumen: "Apertura profesional sin daños cuando dejaste las llaves dentro.",
    descripcion: "Servicio cuidadoso de apertura de vehículos cerrados evitando rayaduras o daños en cerraduras y burletes.",
    detalles: [
      "Técnica no invasiva sin daños",
      "Atención rápida",
      "Cuidado total de puertas y empaques"
    ],
    destacado: false
  },
  {
    id: "alarmas",
    nombre: "Alarmas",
    categoria: "Seguridad",
    imagen: "img/alarmas.jpg",
    resumen: "Instalación de sistemas de alarma para protección total del vehículo.",
    descripcion: "Montaje y configuración de alarmas automotrices con cableado oculto y pruebas completas de respuesta.",
    detalles: [
      "Instalación con cableado oculto",
      "Pruebas de sensores y bloqueo",
      "Compatible con cierre centralizado"
    ],
    destacado: false
  },
  {
    id: "cierre-centralizado",
    nombre: "Cierre centralizado",
    categoria: "Seguridad",
    imagen: "img/cierre-centralizado.jpg",
    resumen: "Automatización del bloqueo y desbloqueo de puertas.",
    descripcion: "Instalación y reparación de sistemas de cierre centralizado integrados con alarma o control remoto.",
    detalles: [
      "Bloqueo sincronizado de puertas",
      "Integración con alarma",
      "Revisión de actuadores y relés"
    ],
    destacado: false
  },
  {
    id: "camara-retroceso",
    nombre: "Cámara de retroceso",
    categoria: "Accesorios",
    imagen: "img/camara-retroceso.jpg",
    resumen: "Montaje de cámara trasera para maniobras más seguras.",
    descripcion: "Instalación discreta de cámara de retroceso con activación automática al engranar reversa.",
    detalles: [
      "Montaje limpio cerca de la placa",
      "Activación automática en reversa",
      "Alineación y prueba de imagen"
    ],
    destacado: false
  },
  {
    id: "luces-ambiente",
    nombre: "Luces de ambiente",
    categoria: "Iluminación",
    imagen: "img/luces-ambiente.jpg",
    resumen: "Iluminación interior personalizada para tablero y puertas.",
    descripcion: "Instalación de tiras y módulos de luz ambiente con acabado discreto y control de color.",
    detalles: [
      "Acabado integrado en tablero y puertas",
      "Colores regulables",
      "Cableado protegido"
    ],
    destacado: false
  },
  {
    id: "gps-motos-autos",
    nombre: "Instalación de GPS",
    categoria: "Seguridad",
    imagen: "img/gps-motos-autos.jpg",
    resumen: "Rastreo y protección con GPS para motos automáticas y autos.",
    descripcion: "Instalación discreta de localizadores GPS en motos automáticas y vehículos para mayor tranquilidad y control.",
    detalles: [
      "Cableado oculto y protegido",
      "Compatible con motos automáticas y carros",
      "Pruebas de encendido y ubicación"
    ],
    destacado: true
  },
  {
    id: "pilas-llaves",
    nombre: "Cambio de pilas para llaves",
    categoria: "Accesorios",
    imagen: "img/pilas-llaves.jpg",
    resumen: "Baterías nuevas CR2016, CR2025, CR2032 y CR2450 para controles.",
    descripcion: "Reemplazo rápido de pilas y baterías de litio para llaves inteligentes y controles de alarma (CR2016, CR2025, CR2032, CR2450 y más).",
    detalles: [
      "Servicio express en minutos",
      "Modelos CR2016, CR2025, CR2032 y CR2450",
      "Prueba de señal del control"
    ],
    destacado: false
  }
];

async function cargarServicios() {
  try {
    const res = await fetch(`data/servicios.json?v=${Date.now()}`, { cache: "no-store" });
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json) && json.length > 0) {
        return json;
      }
    }
  } catch (e) {
    // Usa el respaldo si falla fetch en local
  }
  return SERVICIOS_RESPALDO;
}

async function cargarContacto() {
  const footer = document.getElementById("contacto");
  if (!footer) return;

  let data = {
    nombre: "Más Voltaje",
    subtitulo: "Taller de Electrónica Automotriz",
    direccion: "Nuevo Vedado, La Habana",
    telefono: "5352898406",
    whatsapp: "https://wa.me/5352898406",
    facebook: "https://www.facebook.com/masvoltaje",
    instagram: "https://www.instagram.com/masvoltaje_official/",
    instagram_usuario: "@MASVOLTAJE_OFFICIAL"
  };

  try {
    const res = await fetch(`data/mensajeria.json?v=${Date.now()}`, { cache: "no-store" });
    if (res.ok) {
      const json = await res.json();
      data = { ...data, ...json };
    }
  } catch (e) {
    // Usa el respaldo si no hay servidor o falla la lectura
  }

  footer.innerHTML = `
    <p><strong>${data.nombre}</strong> — ${data.subtitulo}</p>
    <p>${data.direccion} · Tel: ${data.telefono}</p>
    <div class="footer-redes">
      <a href="${data.whatsapp}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
      <a href="${data.facebook}" target="_blank" rel="noopener noreferrer">Facebook</a>
      <a href="${data.instagram}" target="_blank" rel="noopener noreferrer">Instagram (${data.instagram_usuario})</a>
    </div>
  `;
}

function obtenerGaraje() {
  try {
    return JSON.parse(localStorage.getItem("masvoltaje_garaje")) || [];
  } catch (e) {
    return [];
  }
}

function guardarEnGaraje(id) {
  const garaje = obtenerGaraje();
  if (!garaje.includes(id)) {
    garaje.push(id);
    localStorage.setItem("masvoltaje_garaje", JSON.stringify(garaje));
  }
}

function quitarDeGaraje(id) {
  const garaje = obtenerGaraje().filter(item => item !== id);
  localStorage.setItem("masvoltaje_garaje", JSON.stringify(garaje));
}

document.addEventListener("DOMContentLoaded", () => {
  cargarContacto();
});
