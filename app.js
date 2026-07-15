// ============================================
// LA FÁBRICA — carrito + pedido por WhatsApp
// ============================================

const WHATSAPP_NUMBER = "5491136916086";

const PRODUCTS = [
  {
    id: "alfajores-maicena",
    name: "Alfajores de Maicena",
    desc: "Rellenos de dulce de leche, bañados en coco rallado.",
    price: 3200,
    tag: "Clásico",
    img: "alfajores-maicena.jpg"
  },
  {
    id: "bombones-chocolate",
    name: "Bombones Bañados en Chocolate",
    desc: "Baño de chocolate y crocante de maní por encima.",
    price: 3200,
    tag: "Favorito",
    img: "bombones-chocolate.jpg"
  },
  {
    id: "conitos-chocolate-blanco",
    name: "Conitos Bañados en Chocolate Blanco",
    desc: "Masita rellena de dulce de leche, bañada en glasé blanco con hilos de chocolate.",
    price: 3200,
    tag: "Especial",
    img: "conitos-chocolate-blanco.jpg"
  },
  {
    id: "bocaditos-mani",
    name: "Bocaditos con Maní",
    desc: "Bañados en chocolate, con hilo de baño blanco y crocante de maní tostado.",
    price: 3200,
    tag: "Crocante",
    img: "bocaditos-mani.jpg"
  },
  {
    id: "bocaditos-frambuesa",
    name: "Bocaditos de Dulce de Leche y Frambuesa",
    desc: "Dos masitas unidas con relleno de dulce de leche, bañadas en glasé blanco y coronadas con pasta de frambuesa.",
    price: 3200,
    tag: "Especial",
    img: "bocaditos-frambuesa.jpg"
  },
  {
    id: "rosquitas-banadas",
    name: "Rosquitas Bañadas",
    desc: "Mitad chocolate, mitad glasé, con hilo decorativo.",
    price: 3200,
    tag: "Nuevo",
    img: "rosquitas-banadas.jpg"
  },
  {
    id: "canoncitos-dulce-de-leche",
    name: "Canoncitos de Dulce de Leche",
    desc: "Canutillos crocantes rellenos de dulce de leche, espolvoreados con azúcar impalpable.",
    price: 3200,
    tag: "Nuevo",
    img: "canoncitos-dulce-de-leche.jpg"
  },
  {
    id: "trenzas-hojaldre-coco",
    name: "Trenzas Hojaldradas con Coco",
    desc: "Tiritas de masa hojaldrada trenzadas, glaseadas y espolvoreadas con coco y maní.",
    price: 3200,
    tag: "Nuevo",
    img: "trenzas-hojaldre-coco.jpg"
  }
];

let cart = {}; // { productId: qty }

function money(n){
  return "$" + n.toLocaleString("es-AR");
}

function renderProducts(){
  const grid = document.getElementById("gridProductos");
  grid.innerHTML = PRODUCTS.map(p => `
    <article class="card-prod" data-id="${p.id}">
      <div class="ph">
        <span class="tag">${p.tag}</span>
        <img src="images/${p.img}" alt="${p.name}" loading="lazy">
      </div>
      <div class="info">
        <h3>${p.name}</h3>
        <p class="desc">${p.desc}</p>
        <div class="row-bottom">
          <span class="price">${money(p.price)}</span>
          <div class="stepper">
            <button type="button" data-action="minus" data-id="${p.id}" aria-label="Restar">−</button>
            <span id="qty-${p.id}">1</span>
            <button type="button" data-action="plus" data-id="${p.id}" aria-label="Sumar">+</button>
          </div>
        </div>
        <button type="button" class="add-btn" data-action="add" data-id="${p.id}">Agregar al carrito</button>
      </div>
    </article>
  `).join("");
}

function stepQty(id, delta){
  const el = document.getElementById(`qty-${id}`);
  let val = parseInt(el.textContent, 10) + delta;
  if (val < 1) val = 1;
  if (val > 50) val = 50;
  el.textContent = val;
}

function addToCart(id, btn){
  const qtyEl = document.getElementById(`qty-${id}`);
  const qty = parseInt(qtyEl.textContent, 10);
  const product = PRODUCTS.find(x => x.id === id);
  cart[id] = (cart[id] || 0) + qty;
  qtyEl.textContent = "1";
  updateCartUI();
  showToast(`✓ Agregaste ${qty} x ${product.name}`);
  if (btn){
    btn.textContent = "Agregado ✓";
    btn.classList.add("added");
    setTimeout(() => {
      btn.textContent = "Agregar al carrito";
      btn.classList.remove("added");
    }, 900);
  }
}

let toastTimer = null;
function showToast(msg){
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}

function removeFromCart(id){
  delete cart[id];
  updateCartUI();
}

function cartCount(){
  return Object.values(cart).reduce((a,b) => a+b, 0);
}

function cartSubtotal(){
  return Object.entries(cart).reduce((sum, [id, qty]) => {
    const p = PRODUCTS.find(x => x.id === id);
    return sum + (p ? p.price * qty : 0);
  }, 0);
}

function updateCartUI(){
  const count = cartCount();
  const cartCountEl = document.getElementById("cartCount");
  const floatCountEl = document.getElementById("floatCartCount");
  cartCountEl.textContent = count;
  floatCountEl.textContent = count;
  cartCountEl.classList.remove("pulse"); void cartCountEl.offsetWidth; cartCountEl.classList.add("pulse");
  floatCountEl.classList.remove("pulse"); void floatCountEl.offsetWidth; floatCountEl.classList.add("pulse");
  document.getElementById("floatCart").classList.toggle("show", count > 0);

  const body = document.getElementById("drawerBody");
  const entries = Object.entries(cart);

  if (entries.length === 0){
    body.innerHTML = `<p class="cart-empty">Todavía no agregaste masitas.<br>Elegí algo rico del catálogo 🧁</p>`;
  } else {
    body.innerHTML = entries.map(([id, qty]) => {
      const p = PRODUCTS.find(x => x.id === id);
      return `
        <div class="cart-item">
          <img src="images/${p.img}" alt="${p.name}">
          <div class="ci-info">
            <h4>${p.name}</h4>
            <p class="ci-price">${qty} x ${money(p.price)} = ${money(qty*p.price)}</p>
            <button type="button" class="remove" data-action="remove" data-id="${id}">Quitar</button>
          </div>
        </div>
      `;
    }).join("");
  }

  const subtotal = cartSubtotal();
  document.getElementById("subtotalValue").textContent = money(subtotal);
  document.getElementById("waCheckout").disabled = subtotal === 0;
}

function buildWhatsAppMessage(){
  const entries = Object.entries(cart);
  let msg = "¡Hola! Quiero hacer un pedido en Confitería Las Masitas:\n\n";
  entries.forEach(([id, qty]) => {
    const p = PRODUCTS.find(x => x.id === id);
    msg += `• ${qty}x ${p.name} — ${money(qty*p.price)}\n`;
  });
  msg += `\nTotal: ${money(cartSubtotal())}\n\n`;
  msg += "Nombre: \nRetiro o entrega: \nFecha estimada: ";
  return msg;
}

function sendToWhatsApp(){
  if (cartCount() === 0) return;
  const text = encodeURIComponent(buildWhatsAppMessage());
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  window.open(url, "_blank");
}

function openDrawer(){
  document.getElementById("drawer").classList.add("open");
  document.getElementById("overlay").classList.add("open");
  document.body.classList.add("no-scroll");
}
function closeDrawer(){
  document.getElementById("drawer").classList.remove("open");
  document.getElementById("overlay").classList.remove("open");
  document.body.classList.remove("no-scroll");
}

function renderBelt(){
  const track = document.getElementById("beltTrack");
  const imgs = PRODUCTS.map(p => p.img).concat(PRODUCTS.map(p => p.img)); // duplicate for seamless loop
  track.innerHTML = imgs.map(img => `
    <div class="belt-item"><img src="images/${img}" alt="" loading="lazy"></div>
  `).join("");
}

function playLogoBounce(){
  const logo = document.getElementById("logoImg");
  if (!logo || logo.dataset.bouncing === "1") return; // evita re-disparar mientras anima
  logo.dataset.bouncing = "1";

  const rect = logo.getBoundingClientRect();
  const clone = logo.cloneNode(true);
  clone.removeAttribute("id");
  clone.classList.add("logo-clone");
  clone.style.left = rect.left + "px";
  clone.style.top = rect.top + "px";
  clone.style.width = rect.width + "px";
  clone.style.height = rect.height + "px";

  logo.style.visibility = "hidden";
  document.body.appendChild(clone);
  clone.classList.add("bounce-play");

  clone.addEventListener("animationend", () => {
    clone.remove();
    logo.style.visibility = "visible";
    logo.dataset.bouncing = "0";
  }, { once: true });
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderBelt();
  updateCartUI();

  document.body.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const { action, id } = btn.dataset;
    if (action === "plus") stepQty(id, 1);
    if (action === "minus") stepQty(id, -1);
    if (action === "add") addToCart(id, btn);
    if (action === "remove") removeFromCart(id);
  });

  document.getElementById("cartBtn").addEventListener("click", openDrawer);
  document.getElementById("floatCart").addEventListener("click", openDrawer);
  document.getElementById("closeDrawer").addEventListener("click", closeDrawer);
  document.getElementById("overlay").addEventListener("click", closeDrawer);
  document.getElementById("waCheckout").addEventListener("click", sendToWhatsApp);

  document.getElementById("logoImg").addEventListener("click", (e) => {
    e.preventDefault();
    playLogoBounce();
  });
});
