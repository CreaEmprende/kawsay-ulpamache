// ===================== Utilidades de almacenamiento =====================
const DB_KEYS = {
  productos: "kawsay_productos",
  precios: "kawsay_precios",
  miembros: "kawsay_miembros",
  alertaHelada: "kawsay_alerta_helada"
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}
function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// ===================== Navegación por pestañas =====================
const tabButtons = document.querySelectorAll("nav.tabbar button");
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
    document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

// ===================== VITRINA =====================
function fileToDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function renderProductos() {
  const productos = loadJSON(DB_KEYS.productos, []);
  const cont = document.getElementById("listaProductos");
  if (productos.length === 0) {
    cont.innerHTML = '<p class="empty">Aún no hay productos publicados. ¡Sé el primero!</p>';
    return;
  }
  cont.innerHTML = productos
    .slice()
    .reverse()
    .map((p) => {
      const msg = encodeURIComponent(
        `Hola, vi tu producto "${p.nombre}" en la app KAWSAY de Ulpamache. ¿Sigue disponible?`
      );
      const wa = `https://wa.me/51${p.celular.replace(/\D/g, "")}?text=${msg}`;
      return `
      <div class="producto" data-id="${p.id}">
        <img src="${p.foto || ""}" onerror="this.style.display='none'" alt="">
        <div class="info">
          <b>${p.nombre}</b><br>
          <span class="pill">${p.categoria}</span>
          <div class="precio">S/ ${Number(p.precio).toFixed(2)} ${p.unidad}</div>
          <div style="font-size:.78rem;color:#777;">${p.cantidad || ""}</div>
          <div style="margin-top:6px;display:flex;gap:6px;">
            <a class="btn whatsapp small" href="${wa}" target="_blank" style="text-decoration:none;color:#fff;">💬 Contactar</a>
            <button class="btn danger small" onclick="eliminarProducto('${p.id}')">Eliminar</button>
          </div>
        </div>
      </div>`;
    })
    .join("");
}

window.eliminarProducto = function (id) {
  let productos = loadJSON(DB_KEYS.productos, []);
  productos = productos.filter((p) => p.id !== id);
  saveJSON(DB_KEYS.productos, productos);
  renderProductos();
};

document.getElementById("formProducto").addEventListener("submit", async (e) => {
  e.preventDefault();
  const fotoInput = document.getElementById("pFoto");
  let fotoData = "";
  if (fotoInput.files && fotoInput.files[0]) {
    try {
      fotoData = await fileToDataURL(fotoInput.files[0]);
    } catch (err) {
      fotoData = "";
    }
  }
  const producto = {
    id: Date.now().toString(36),
    nombre: document.getElementById("pNombre").value.trim(),
    categoria: document.getElementById("pCategoria").value,
    precio: document.getElementById("pPrecio").value,
    unidad: document.getElementById("pUnidad").value,
    cantidad: document.getElementById("pCantidad").value.trim(),
    celular: document.getElementById("pCelular").value.trim(),
    foto: fotoData
  };
  const productos = loadJSON(DB_KEYS.productos, []);
  productos.push(producto);
  saveJSON(DB_KEYS.productos, productos);
  e.target.reset();
  renderProductos();
});

// ===================== PRECIO JUSTO =====================
const PRECIOS_DEFECTO = [
  { producto: "Papa nativa (arroba)", precio: "S/ 18 - 22", fecha: "Referencial" },
  { producto: "Queso fresco (kg)", precio: "S/ 12 - 15", fecha: "Referencial" },
  { producto: "Oveja (unidad)", precio: "S/ 180 - 250", fecha: "Referencial" },
  { producto: "Tejido de lana (unidad)", precio: "S/ 25 - 60", fecha: "Referencial" }
];

function renderPrecios() {
  const precios = loadJSON(DB_KEYS.precios, null) || PRECIOS_DEFECTO;
  const tbody = document.querySelector("#tablaPrecios tbody");
  tbody.innerHTML = precios
    .map(
      (p, i) => `
    <tr>
      <td>${p.producto}</td>
      <td>${p.precio}</td>
      <td style="font-size:.72rem;color:#888;">${p.fecha}</td>
      <td><button class="btn danger small" onclick="eliminarPrecio(${i})">✕</button></td>
    </tr>`
    )
    .join("");
}
window.eliminarPrecio = function (i) {
  const precios = loadJSON(DB_KEYS.precios, PRECIOS_DEFECTO);
  precios.splice(i, 1);
  saveJSON(DB_KEYS.precios, precios);
  renderPrecios();
};
document.getElementById("btnAgregarPrecio").addEventListener("click", () => {
  const producto = prompt("Nombre del producto:");
  if (!producto) return;
  const precio = prompt("Precio de referencia (ej. S/ 20 - 25):");
  if (!precio) return;
  const precios = loadJSON(DB_KEYS.precios, PRECIOS_DEFECTO);
  precios.push({ producto, precio, fecha: new Date().toLocaleDateString("es-PE") });
  saveJSON(DB_KEYS.precios, precios);
  renderPrecios();
});

// ===================== MI NEGOCIO =====================
document.getElementById("btnCalcularNegocio").addEventListener("click", () => {
  const cf = parseFloat(document.getElementById("costoFijo").value) || 0;
  const cv = parseFloat(document.getElementById("costoVariable").value) || 0;
  const pv = parseFloat(document.getElementById("precioVenta").value) || 0;
  const uds = parseFloat(document.getElementById("unidadesVenta").value) || 0;

  const cont = document.getElementById("resultadoNegocio");

  if (pv <= cv) {
    cont.innerHTML = `<div class="resultado alerta">
      <p>⚠️ Tu precio de venta (S/ ${pv.toFixed(2)}) es menor o igual a tu costo variable (S/ ${cv.toFixed(2)}).</p>
      <p>Con este precio, <b>pierdes dinero en cada unidad vendida.</b> Sube el precio o reduce tus costos.</p>
    </div>`;
    return;
  }

  const margenUnitario = pv - cv;
  const puntoEquilibrio = cf / margenUnitario;
  const ingresoTotal = pv * uds;
  const costoTotal = cf + cv * uds;
  const gananciaTotal = ingresoTotal - costoTotal;

  const claseResultado = gananciaTotal >= 0 ? "ok" : "alerta";

  cont.innerHTML = `
    <div class="resultado">
      <p>Margen por unidad</p>
      <div class="num">S/ ${margenUnitario.toFixed(2)}</div>
    </div>
    <div class="resultado">
      <p>Punto de equilibrio (unidades que debes vender para no perder)</p>
      <div class="num">${Math.ceil(puntoEquilibrio)} unidades</div>
    </div>
    <div class="resultado ${claseResultado}">
      <p>Con ${uds} unidades vendidas al mes, tu resultado es:</p>
      <div class="num">${gananciaTotal >= 0 ? "Ganancia" : "Pérdida"}: S/ ${Math.abs(gananciaTotal).toFixed(2)}</div>
    </div>
  `;
});

// ===================== AHORRO COMUNAL =====================
function renderMiembros() {
  const miembros = loadJSON(DB_KEYS.miembros, []);
  const cont = document.getElementById("listaMiembros");
  const turnoCont = document.getElementById("turnoActual");

  if (miembros.length === 0) {
    cont.innerHTML = '<p class="empty">Aún no hay integrantes registrados.</p>';
    turnoCont.innerHTML = "";
    return;
  }

  const totalSemanal = miembros.reduce((acc, m) => acc + Number(m.aporte || 0), 0);

  cont.innerHTML = miembros
    .map(
      (m, i) => `
    <div class="miembro-row">
      <span>${i + 1}. ${m.nombre}</span>
      <span>S/ ${Number(m.aporte).toFixed(2)} / sem. <button class="btn danger small" onclick="eliminarMiembro(${i})">✕</button></span>
    </div>`
    )
    .join("");

  // Turno rotativo simple según la semana del año
  const semanaDelAnio = Math.floor(
    (new Date() - new Date(new Date().getFullYear(), 0, 1)) / (7 * 24 * 60 * 60 * 1000)
  );
  const turnoIndex = semanaDelAnio % miembros.length;
  const beneficiario = miembros[turnoIndex];
  const montoRecibido = totalSemanal;

  turnoCont.innerHTML = `
    <div class="turno-actual">
      🏆 Turno de esta semana: <b>${beneficiario.nombre}</b><br>
      Recibe aprox. S/ ${montoRecibido.toFixed(2)} (aporte total del grupo)
    </div>`;
}
window.eliminarMiembro = function (i) {
  const miembros = loadJSON(DB_KEYS.miembros, []);
  miembros.splice(i, 1);
  saveJSON(DB_KEYS.miembros, miembros);
  renderMiembros();
};
document.getElementById("btnAgregarMiembro").addEventListener("click", () => {
  const nombre = document.getElementById("miembroNombre").value.trim();
  const aporte = document.getElementById("miembroAporte").value;
  if (!nombre || !aporte) {
    alert("Completa el nombre y el aporte semanal.");
    return;
  }
  const miembros = loadJSON(DB_KEYS.miembros, []);
  miembros.push({ nombre, aporte });
  saveJSON(DB_KEYS.miembros, miembros);
  document.getElementById("miembroNombre").value = "";
  document.getElementById("miembroAporte").value = "";
  renderMiembros();
});

// ===================== CLIMA Y SIEMBRA =====================
const MESES = [
  { m: "Ene", tarea: "Deshierbo" },
  { m: "Feb", tarea: "Aporque" },
  { m: "Mar", tarea: "Aporque" },
  { m: "Abr", tarea: "Cosecha" },
  { m: "May", tarea: "Cosecha" },
  { m: "Jun", tarea: "Descanso" },
  { m: "Jul", tarea: "Prep. suelo" },
  { m: "Ago", tarea: "Prep. suelo" },
  { m: "Sep", tarea: "Siembra" },
  { m: "Oct", tarea: "Siembra" },
  { m: "Nov", tarea: "Deshierbo" },
  { m: "Dic", tarea: "Deshierbo" }
];
function renderCalendario() {
  const mesActual = new Date().getMonth();
  const cont = document.getElementById("calendarioSiembra");
  cont.innerHTML = MESES.map(
    (item, i) => `
    <div class="mes ${i === mesActual ? "activo" : ""}">
      <b>${item.m}</b>${item.tarea}
    </div>`
  ).join("");
}

document.getElementById("alertaHelada").addEventListener("change", (e) => {
  saveJSON(DB_KEYS.alertaHelada, e.target.checked);
  renderAlertaEstado();
});
function renderAlertaEstado() {
  const activa = loadJSON(DB_KEYS.alertaHelada, false);
  document.getElementById("alertaHelada").checked = !!activa;
  const mes = new Date().getMonth(); // 0=Ene
  const enTemporada = mes >= 4 && mes <= 7; // May-Ago
  const estado = document.getElementById("estadoAlerta");
  if (!activa) {
    estado.innerHTML = "";
    return;
  }
  estado.innerHTML = enTemporada
    ? '<b style="color:#B4432E;">❄️ Estamos en temporada de heladas. Revisa tus cultivos por las noches.</b>'
    : "✅ Fuera de temporada de heladas por ahora.";
}

// ===================== AJUSTES: respaldo =====================
document.getElementById("btnExportar").addEventListener("click", () => {
  const backup = {
    productos: loadJSON(DB_KEYS.productos, []),
    precios: loadJSON(DB_KEYS.precios, PRECIOS_DEFECTO),
    miembros: loadJSON(DB_KEYS.miembros, []),
    exportadoEl: new Date().toISOString()
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "kawsay_respaldo.json";
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("inputImportar").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (data.productos) saveJSON(DB_KEYS.productos, data.productos);
      if (data.precios) saveJSON(DB_KEYS.precios, data.precios);
      if (data.miembros) saveJSON(DB_KEYS.miembros, data.miembros);
      renderProductos();
      renderPrecios();
      renderMiembros();
      alert("Respaldo importado correctamente.");
    } catch (err) {
      alert("El archivo no es un respaldo válido de KAWSAY.");
    }
  };
  reader.readAsText(file);
});

document.getElementById("btnLimpiar").addEventListener("click", () => {
  if (confirm("¿Seguro que deseas borrar TODOS los datos guardados en este celular?")) {
    Object.values(DB_KEYS).forEach((k) => localStorage.removeItem(k));
    renderProductos();
    renderPrecios();
    renderMiembros();
    renderAlertaEstado();
    alert("Datos borrados.");
  }
});

// ===================== Instalación PWA =====================
let deferredPrompt;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  document.getElementById("instalarBanner").style.display = "flex";
});
document.getElementById("btnInstalar").addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  document.getElementById("instalarBanner").style.display = "none";
});
window.addEventListener("appinstalled", () => {
  document.getElementById("instalarBanner").style.display = "none";
});

// ===================== Registro del Service Worker =====================
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

// ===================== Inicialización =====================
renderProductos();
renderPrecios();
renderMiembros();
renderCalendario();
renderAlertaEstado();
