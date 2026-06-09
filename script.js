const products = [
  {
    id: 1,
    name: "Aguacate",
    price: 4500,
    category: "Frutas",
    img: "aguacate.jpeg",
    desc: "Pack de 4 unidades premium.",
  },
  {
    id: 2,
    name: "Ajo",
    price: 5000,
    category: "Condimentos",
    img: "ajo.jpeg",
    desc: "Bolsa de 20 ajos ya pelados.",
  },
  {
    id: 3,
    name: "Arroz",
    price: 3500,
    category: "Granos",
    img: "arroz.jpg",
    desc: "Bolsa de arroz integral de 1 kg.",
  },
  {
    id: 4,
    name: "Café",
    price: 4000,
    category: "Granos",
    img: "cafe.jpg",
    desc: "Paquete importado de Colombia.",
  },
  {
    id: 5,
    name: "Calabaza",
    price: 3700,
    category: "Viandas",
    img: "calabaza.jpeg",
    desc: "Calabaza robusta y fresca.",
  },
  {
    id: 6,
    name: "Cebolla",
    price: 5000,
    category: "Condimentos",
    img: "cebolla.jpeg",
    desc: "Pack de 10 unidades premium.",
  },
  {
    id: 7,
    name: "Lechuga",
    price: 2500,
    category: "Verduras",
    img: "lechuga.jpeg",
    desc: "Lechuga cultivada con productos orgánicos.",
  },
  {
    id: 8,
    name: "Maíz",
    price: 5500,
    category: "Granos",
    img: "maiz.jpeg",
    desc: "Maíz perfecto para hacer tamales",
  },
  {
    id: 9,
    name: "Papa",
    price: 4050,
    category: "Viandas",
    img: "papa.jpeg",
    desc: "Papas ideales para pure.",
  },
  {
    id: 10,
    name: "Tomate",
    price: 6500,
    category: "Frutas",
    img: "tomate.jpeg",
    desc: "10 kg de tomate fresco.",
  },
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderProducts(filteredProducts) {
  const grid = document.getElementById("products-grid");
  grid.innerHTML = "";

  filteredProducts.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.desc}</p>
        <div class="price"> ${product.price.toLocaleString()}</div>
        <button class="add-to-cart" data-id="${product.id}">Agregar al carrito</button>
      </div>
    `;
    grid.appendChild(card);
  });

  document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = parseInt(e.target.dataset.id);
      addToCart(id);
    });
  });
}

function filterProducts() {
  const searchTerm = document
    .getElementById("search-input")
    .value.toLowerCase();
  const activeCategory = document.querySelector(".categories button.active")
    .dataset.category;

  let filtered = products;

  if (activeCategory !== "all") {
    filtered = filtered.filter((p) => p.category === activeCategory);
  }

  if (searchTerm) {
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(searchTerm) ||
        p.desc.toLowerCase().includes(searchTerm),
    );
  }

  renderProducts(filtered);
}

function addToCart(id) {
  const product = products.find((p) => p.id === id);
  const existing = cart.find((item) => item.id === id);

  if (existing) {
    existing.quantity = (existing.quantity || 1) + 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  showToast(`${product.name} agregado al carrito`);
}

function updateCartCount() {
  const count = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);
  document.getElementById("cart-count").textContent = count;
}

function renderCart() {
  const container = document.getElementById("cart-items");
  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML =
      '<p style="text-align:center; padding:2rem;">Tu carrito está vacío</p>';
    document.getElementById("cart-total").textContent = "0";
    return;
  }

  cart.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "cart-item";
    div.style.cssText =
      "display:flex; gap:1rem; margin-bottom:1rem; padding-bottom:1rem; border-bottom:1px solid #eee;";
    div.innerHTML = `
      <img src="${item.img}" style="width:70px; height:70px; object-fit:cover; border-radius:8px;">
      <div style="flex:1;">
        <h4>${item.name}</h4>
        <p> ${item.price.toLocaleString()} × ${item.quantity || 1}</p>
        <div style="display:flex; gap:10px; margin-top:8px;">
          <button class="qty-btn" data-index="${index}" data-action="minus">-</button>
          <span>${item.quantity || 1}</span>
          <button class="qty-btn" data-index="${index}" data-action="plus">+</button>
          <button class="remove-btn" data-index="${index}" style="margin-left:auto; color:#d32f2f;">Eliminar</button>
        </div>
      </div>
    `;
    container.appendChild(div);
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0,
  );
  document.getElementById("cart-total").textContent = total.toLocaleString();
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.style.display = "block";
  setTimeout(() => (toast.style.display = "none"), 2500);
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts(products);
  updateCartCount();

  document.querySelectorAll(".categories button").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".categories button")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      filterProducts();
    });
  });

  document
    .getElementById("search-input")
    .addEventListener("input", filterProducts);

  document.getElementById("cart-btn").addEventListener("click", () => {
    document.getElementById("cart-sidebar").style.display = "flex";
    renderCart();
  });

  document.getElementById("close-cart").addEventListener("click", () => {
    document.getElementById("cart-sidebar").style.display = "none";
  });

  document.getElementById("checkout-btn").addEventListener("click", () => {
    if (cart.length > 0) {
      alert("🎉 ¡Compra realizada con éxito! Gracias por elegir VerduraFresh.");
      cart = [];
      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartCount();
      document.getElementById("cart-sidebar").style.display = "none";
    }
  });

  document.getElementById("cart-items").addEventListener("click", (e) => {
    if (e.target.classList.contains("qty-btn")) {
      const index = parseInt(e.target.dataset.index);
      const action = e.target.dataset.action;

      if (action === "plus")
        cart[index].quantity = (cart[index].quantity || 1) + 1;
      if (action === "minus" && cart[index].quantity > 1)
        cart[index].quantity--;

      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
      updateCartCount();
    }

    if (e.target.classList.contains("remove-btn")) {
      const index = parseInt(e.target.dataset.index);
      cart.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
      updateCartCount();
    }
  });
});
