// script.js - keranjang sederhana (client-side)
// Pastikan file ini disimpan di folder sama dengan index.html

document.addEventListener("DOMContentLoaded", () => {
  const cartBtn = document.getElementById("cartBtn");
  const cartPanel = document.getElementById("cart");
  const closeCart = document.getElementById("closeCart");
  const cartItemsEl = document.getElementById("cartItems");
  const cartCountEl = document.getElementById("cartCount");
  const cartTotalEl = document.getElementById("cartTotal");
  const checkoutBtn = document.getElementById("checkoutBtn");

  // in-memory cart (bisa ganti ke localStorage)
  let cart = [];

  // helper -> format Rp
  function formatRp(num) {
    return "Rp " + Number(num).toLocaleString("id-ID");
  }

  // update UI cart count
  function updateCartCount() {
    const totalCount = cart.reduce((s, i) => s + i.qty, 0);
    cartCountEl.textContent = totalCount;
  }

  // render cart items
  function renderCart() {
    cartItemsEl.innerHTML = "";
    if (cart.length === 0) {
      cartItemsEl.innerHTML = '<p class="empty">Keranjang kosong</p>';
      cartTotalEl.textContent = "Rp 0";
      updateCartCount();
      return;
    }

    cart.forEach((item) => {
      const el = document.createElement("div");
      el.className = "cart-item";
      el.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <div class="ci-info">
          <h4>${item.name}</h4>
          <small>${formatRp(item.price)} x ${item.qty}</small>
        </div>
        <div class="ci-actions">
          <button class="plus" data-id="${item.id}">+</button>
          <button class="minus" data-id="${item.id}">−</button>
          <button class="remove" data-id="${item.id}">hapus</button>
        </div>
      `;
      cartItemsEl.appendChild(el);
    });

    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    cartTotalEl.textContent = formatRp(total);
    updateCartCount();
  }

  // find product card data and add to cart
  function addToCartFromElement(el) {
    const itemEl = el.closest(".produk-item");
    if (!itemEl) return;
    const id = itemEl.dataset.id;
    const name = itemEl.dataset.name;
    const price = Number(itemEl.dataset.price);
    const img = itemEl.dataset.img;

    const idx = cart.findIndex((i) => i.id === id);
    if (idx === -1) {
      cart.push({ id, name, price, img, qty: 1 });
    } else {
      cart[idx].qty += 1;
    }
    renderCart();
    // open panel briefly
    openCart();
  }

  // open / close cart
  function openCart() {
    cartPanel.classList.remove("hidden");
    cartPanel.setAttribute("aria-hidden", "false");
  }
  function closeCartPanel() {
    cartPanel.classList.add("hidden");
    cartPanel.setAttribute("aria-hidden", "true");
  }

  // click add-to-cart for each product
  document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      addToCartFromElement(e.currentTarget);
    });
  });

  // cart button toggle
  cartBtn.addEventListener("click", () => {
    if (cartPanel.classList.contains("hidden")) openCart();
    else closeCartPanel();
  });
  closeCart.addEventListener("click", closeCartPanel);

  // delegate cart actions (plus, minus, remove)
  cartItemsEl.addEventListener("click", (e) => {
    const target = e.target;
    const id = target.dataset?.id;
    if (!id) return;

    if (target.classList.contains("plus")) {
      const idx = cart.findIndex((i) => i.id === id);
      if (idx > -1) {
        cart[idx].qty += 1;
        renderCart();
      }
    } else if (target.classList.contains("minus")) {
      const idx = cart.findIndex((i) => i.id === id);
      if (idx > -1) {
        cart[idx].qty -= 1;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
        renderCart();
      }
    } else if (target.classList.contains("remove")) {
      cart = cart.filter((i) => i.id !== id);
      renderCart();
    }
  });

  // checkout (demo)
  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Keranjang kosong. Silakan pilih produk terlebih dahulu.");
      return;
    }

    // arahkan langsung ke Instagram Glowties
    window.open("https://www.instagram.com/glowwtiess_/", "_blank");

    // opsional: kosongkan keranjang setelah checkout
    cart = [];
    renderCart();
    closeCartPanel();
  });

  // inisialisasi
  renderCart();
});
