// ==================== CARRITO ====================
let carrito = [];

// Agregar al carrito con cantidad
function agregarCarrito(nombre, precio, img) {
  let existente = carrito.find(p => p.nombre === nombre);

  if (existente) {
    existente.cantidad++;
  } else {
    carrito.push({ nombre, precio, img, cantidad: 1 });
  }

  mostrarCarrito();
  abrirSidebar();
}

// Mostrar carrito
function mostrarCarrito() {
  const lista = document.getElementById("listaCarrito");
  const total = document.getElementById("total");

  lista.innerHTML = "";
  let suma = 0;

  carrito.forEach((item, index) => {
    suma += item.precio * item.cantidad;

    lista.innerHTML += `
      <li class="cart-item">
        <img src="${item.img}" class="cart-img">

        <div class="cart-info">
          <h4>${item.nombre}</h4>
          <p>S/ ${item.precio}</p>
        </div>

        <div class="qty-controls">
          <button onclick="cambiarCantidad(${index}, -1)">−</button>
          <span>${item.cantidad}</span>
          <button onclick="cambiarCantidad(${index}, 1)">+</button>
        </div>
      </li>
    `;
  });

  total.innerHTML = `Total: S/ ${suma}`;
}

// Cambiar cantidad
function cambiarCantidad(index, valor) {
  carrito[index].cantidad += valor;

  if (carrito[index].cantidad <= 0) {
    carrito.splice(index, 1);
  }

  mostrarCarrito();
}

// Vaciar carrito
function vaciarCarrito() {
  carrito = [];
  mostrarCarrito();
  alert("Carrito vacío");
}

// ==================== SIDEBAR ====================
// ==================== SIDEBAR ====================
const sidebar = document.getElementById("sidebarCarrito");
const btnCarrito = document.getElementById("btnCarrito");
const cerrarSidebar = document.getElementById("cerrarSidebar");

// Esta función se usa cuando agregas al carrito (siempre debe abrir)
function abrirSidebar() {
  if (!sidebar) return;
  sidebar.classList.add("open");
}

// Botón del carrito: ahora HACE TOGGLE (abre y cierra)
if (btnCarrito && sidebar) {
  btnCarrito.onclick = () => {
    if (sidebar.classList.contains("open")) {
      sidebar.classList.remove("open");  // si está abierto, lo cierra
    } else {
      sidebar.classList.add("open");      // si está cerrado, lo abre
    }
  };
}

// Botón "X" del sidebar: siempre cierra
if (cerrarSidebar && sidebar) {
  cerrarSidebar.onclick = () => sidebar.classList.remove("open");
}



// ==================== RENDER DE PRODUCTOS ====================
function renderProductos(data) {
  const cont = document.getElementById("productos");
  if (!cont) return;

  cont.innerHTML = "";
  data.forEach(p => {
    cont.innerHTML += `
      <div class="product">
        <img src="${p.img}">
        <h3>${p.nombre}</h3>
        <p>Precio: S/ ${p.precio}</p>
        <button class="btn-primary" onclick="agregarCarrito('${p.nombre}', ${p.precio}, '${p.img}')">
          Agregar al carrito
        </button>
      </div>
    `;
  });
}


// ==================== FILTROS & RENDER ====================
let distritoSeleccionado = "";
let categoriaSeleccionada = "todos";

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("listadoLugares")) renderLugares(lugares);
  if (document.getElementById("productos")) renderProductos(productos);
  if (document.getElementById("restaurantesContainer")) renderRestaurantes(restaurantes);
  if (document.getElementById("artesaniasContainer")) renderArtesanias(lugares.filter(l => l.id >= 6));
  if (document.getElementById("hotelesContainer")) renderHoteles(hoteles);
  if (document.getElementById("agenciasContainer")) renderAgencias(agencias);
});


// ==================== RENDERIZAR TARJETAS ====================

// Render Lugares con estrellas
function renderLugares(lista) {
  const cont = document.getElementById("listadoLugares");
  if (!cont) return;

  cont.innerHTML = "";
  lista.forEach(l => {
    const rating = obtenerRating(l.id);

    cont.innerHTML += `
      <div class="card" onclick="abrirLugar(${l.id})">
        <img src="${l.img}">
        <h3>${l.nombre}</h3>
        <p>${l.descripcion}</p>

        <div class="rating" data-id="${l.id}">
          ${estrellasHTML(rating, l.id)}
        </div>
      </div>
    `;
  });

  activarEventosRating();
}


function renderRestaurantes(data) {
  const cont = document.getElementById("restaurantesContainer");
  if (!cont) return;

  cont.innerHTML = "";
  data.forEach(r => {
    const rating = obtenerRating(r.id);

    cont.innerHTML += `
      <div class="card">
        <img src="${r.img}">
        <h3>${r.nombre}</h3>
        <p>${r.descripcion}</p>
        <small>${r.direccion}</small>

        <div class="rating" data-id="${r.id}">
          ${estrellasHTML(rating, r.id)}
        </div>
      </div>
    `;
  });

  activarEventosRating();
}


function renderArtesanias(data) {
  const cont = document.getElementById("artesaniasContainer");
  if (!cont) return;

  cont.innerHTML = "";
  data.forEach(a => {
    const rating = obtenerRating(a.id);

    cont.innerHTML += `
      <div class="card">
        <img src="${a.img}">
        <h3>${a.nombre}</h3>
        <p>${a.descripcion}</p>

        <div class="rating" data-id="${a.id}">
          ${estrellasHTML(rating, a.id)}
        </div>
      </div>
    `;
  });

  activarEventosRating();
}


function renderHoteles(data) {
  const cont = document.getElementById("hotelesContainer");
  if (!cont) return;

  cont.innerHTML = "";
  data.forEach(h => {
    const rating = obtenerRating(h.id);

    cont.innerHTML += `
      <div class="card">
        <img src="${h.img}">
        <h3>${h.nombre}</h3>
        <p>${h.descripcion}</p>
        <small>${h.direccion}</small>

        <div class="rating" data-id="${h.id}">
          ${estrellasHTML(rating, h.id)}
        </div>
      </div>
    `;
  });

  activarEventosRating();
}


function renderAgencias(data) {
  const cont = document.getElementById("agenciasContainer");
  if (!cont) return;

  cont.innerHTML = "";
  data.forEach(t => {
    const rating = obtenerRating(t.id);

    cont.innerHTML += `
      <div class="card">
        <img src="${t.img}">
        <h3>${t.nombre}</h3>
        <p>${t.descripcion}</p>
        <small>📞 ${t.telefono}</small>

        <div class="rating" data-id="${t.id}">
          ${estrellasHTML(rating, t.id)}
        </div>
      </div>
    `;
  });

  activarEventosRating();
}


// ==================== BUSCADOR ====================
function buscarLugar() {
  const input = document.getElementById("buscador");
  if (!input) return;

  const texto = input.value.toLowerCase();
  let listaFiltrada = lugares.filter(l => l.nombre.toLowerCase().includes(texto));

  if (distritoSeleccionado) listaFiltrada = listaFiltrada.filter(l => l.distrito === distritoSeleccionado);

  renderLugares(listaFiltrada);
}


// ==================== FILTROS ====================
function filtrarDistrito(distrito) {
  distritoSeleccionado = distrito;

  document.querySelectorAll(".chip").forEach(chip => {
    chip.classList.remove("active-chip");
    if (chip.textContent.trim() === distrito || (distrito === "" && chip.textContent.trim() === "Todos")) {
      chip.classList.add("active-chip");
    }
  });

  aplicarFiltrosCombinados();
}


function filtrarCategoria(categoria) {
  categoriaSeleccionada = categoria;

  document.querySelectorAll(".categoria-chip").forEach(btn => {
    btn.classList.remove("active-cat");
    if (btn.textContent.toLowerCase().includes(categoria) || categoria === "todos" && btn.textContent === "Todos") {
      btn.classList.add("active-cat");
    }
  });

  aplicarFiltrosCombinados();
}


function aplicarFiltrosCombinados() {
  const texto = document.getElementById("buscador") ? document.getElementById("buscador").value.toLowerCase() : "";
  let listaFinal = lugares;

  if (distritoSeleccionado) listaFinal = listaFinal.filter(l => l.distrito === distritoSeleccionado);

  if (categoriaSeleccionada === "lugares") listaFinal = listaFinal.filter(l => l.id <= 5);
  if (categoriaSeleccionada === "artesanias") listaFinal = listaFinal.filter(l => l.id >= 6);

  if (categoriaSeleccionada === "restaurantes") return renderRestaurantes(restaurantes);
  if (categoriaSeleccionada === "hoteles") return renderHoteles(hoteles);
  if (categoriaSeleccionada === "agencias") return renderAgencias(agencias);

  if (texto) listaFinal = listaFinal.filter(l => l.nombre.toLowerCase().includes(texto));

  renderLugares(listaFinal);
}


// ==================== DETALLE ====================
function abrirLugar(id) {
  window.location.href = `lugar.html?id=${id}`;
}


// ==================== RATING ====================
function estrellasHTML(valor, id) {
  let html = "";
  for (let i = 1; i <= 5; i++) {
    html += `<span class="estrella" data-value="${i}" data-id="${id}">${i <= valor ? "★" : "☆"}</span>`;
  }
  return html;
}

function guardarRating(id, valor) {
  localStorage.setItem("rating_" + id, valor);
}

function obtenerRating(id) {
  return Number(localStorage.getItem("rating_" + id)) || 0;
}

function activarEventosRating() {
  document.querySelectorAll(".estrella").forEach(star => {
    star.addEventListener("click", () => {
      const id = star.getAttribute("data-id");
      const valor = star.getAttribute("data-value");

      guardarRating(id, valor);
      aplicarFiltrosCombinados(); 
    });
  });
}
