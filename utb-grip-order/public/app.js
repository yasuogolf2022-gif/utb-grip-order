const products = [
  {
    id: "golf-pride-tour-velvet-rubber",
    name: "\u30b4\u30eb\u30d5\u30d7\u30e9\u30a4\u30c9 \u30c4\u30a2\u30fc\u30d9\u30eb\u30d9\u30c3\u30c8 \u30e9\u30d0\u30fc",
    category: "golf-pride",
    color: "\u30d6\u30e9\u30c3\u30af",
    size: "\u6a19\u6e96",
    price: 1600,
    swatch: "#1f2522",
  },
  { id: "tour-velvet-rubber-360-m60-round", name: "\u30d9\u30eb\u30d9\u30c3\u30c8\u30e9\u30d0\u30fc360 M60", category: "golf-pride", color: "\u30d6\u30e9\u30c3\u30af", size: "M60 / \u30d0\u30c3\u30af\u30e9\u30a4\u30f3\u7121\u3057", price: 1600, swatch: "#1f2522" },
  { id: "tour-velvet-plus4-standard", name: "\u30b4\u30eb\u30d5\u30d7\u30e9\u30a4\u30c9 \u30c4\u30a2\u30fc\u30d9\u30eb\u30d9\u30c3\u30c8 \u30d7\u30e9\u30b94 \u30b9\u30bf\u30f3\u30c0\u30fc\u30c9", category: "golf-pride", color: "\u30d6\u30e9\u30c3\u30af", size: "\u30b9\u30bf\u30f3\u30c0\u30fc\u30c9", price: 1600, swatch: "#1f2522" },
  { id: "tour-velvet-plus4-mid", name: "\u30b4\u30eb\u30d5\u30d7\u30e9\u30a4\u30c9 \u30c4\u30a2\u30fc\u30d9\u30eb\u30d9\u30c3\u30c8 \u30d7\u30e9\u30b94 \u30df\u30c3\u30c9", category: "golf-pride", color: "\u30d6\u30e9\u30c3\u30af", size: "\u30df\u30c3\u30c9", price: 1600, swatch: "#1f2522" },
  { id: "mcc-teams-plus4-standard", name: "MCC TEAMS \u30d7\u30e9\u30b94 \u30b9\u30bf\u30f3\u30c0\u30fc\u30c9", category: "golf-pride", color: "\u30c1\u30fc\u30e0\u30ab\u30e9\u30fc", size: "\u30b9\u30bf\u30f3\u30c0\u30fc\u30c9", price: 2400, swatch: "#244f86" },
  { id: "mcc-teams-plus4-mid", name: "MCC TEAMS \u30d7\u30e9\u30b94 \u30df\u30c3\u30c9", category: "golf-pride", color: "\u30c1\u30fc\u30e0\u30ab\u30e9\u30fc", size: "\u30df\u30c3\u30c9", price: 2400, swatch: "#244f86" },
  { id: "cp2-wrap-52g-round", name: "CP2 \u30e9\u30c3\u30d7", category: "golf-pride", color: "\u30cd\u30a4\u30d3\u30fc", size: "52g / \u30d0\u30c3\u30af\u30e9\u30a4\u30f3\u7121\u3057", price: 2200, swatch: "#283d5d" },
  { id: "iomic-sticky-18-ribbed", name: "\u30a4\u30aa\u30df\u30c3\u30af \u30b9\u30c6\u30a3\u30c3\u30ad\u30fc 1.8", category: "iomic", color: "\u30ab\u30e9\u30fc\u9078\u629e", size: "1.8 / \u30d0\u30c3\u30af\u30e9\u30a4\u30f3\u6709\u308a", price: 2000, swatch: "#a43e3e" },
  { id: "iomic-sticky-18-round", name: "\u30a4\u30aa\u30df\u30c3\u30af \u30b9\u30c6\u30a3\u30c3\u30ad\u30fc 1.8", category: "iomic", color: "\u30ab\u30e9\u30fc\u9078\u629e", size: "1.8 / \u30d0\u30c3\u30af\u30e9\u30a4\u30f3\u7121\u3057", price: 2000, swatch: "#a43e3e" },
  { id: "iomic-sticky-23-ribbed", name: "\u30a4\u30aa\u30df\u30c3\u30af \u30b9\u30c6\u30a3\u30c3\u30ad\u30fc 2.3", category: "iomic", color: "\u30ab\u30e9\u30fc\u9078\u629e", size: "2.3 / \u30d0\u30c3\u30af\u30e9\u30a4\u30f3\u6709\u308a", price: 2000, swatch: "#a43e3e" },
  { id: "iomic-sticky-23-round", name: "\u30a4\u30aa\u30df\u30c3\u30af \u30b9\u30c6\u30a3\u30c3\u30ad\u30fc 2.3", category: "iomic", color: "\u30ab\u30e9\u30fc\u9078\u629e", size: "2.3 / \u30d0\u30c3\u30af\u30e9\u30a4\u30f3\u7121\u3057", price: 2000, swatch: "#a43e3e" },
  { id: "iomic-sticky-opus-bicolor-18-ribbed", name: "\u30a4\u30aa\u30df\u30c3\u30af \u30b9\u30c6\u30a3\u30c3\u30ad\u30fc\u30aa\u30fc\u30d1\u30b9 Bi\u30ab\u30e9\u30fc 1.8", category: "iomic", color: "Bi\u30ab\u30e9\u30fc", size: "1.8 / \u30d0\u30c3\u30af\u30e9\u30a4\u30f3\u6709\u308a", price: 2000, swatch: "#3c4f9f" },
  { id: "iomic-sticky-opus-bicolor-18-round", name: "\u30a4\u30aa\u30df\u30c3\u30af \u30b9\u30c6\u30a3\u30c3\u30ad\u30fc\u30aa\u30fc\u30d1\u30b9 Bi\u30ab\u30e9\u30fc 1.8", category: "iomic", color: "Bi\u30ab\u30e9\u30fc", size: "1.8 / \u30d0\u30c3\u30af\u30e9\u30a4\u30f3\u7121\u3057", price: 2000, swatch: "#3c4f9f" },
  { id: "elite-td50-ribbed", name: "\u30a8\u30ea\u30fc\u30c8\u30b0\u30ea\u30c3\u30d7 TD50", category: "elite", color: "\u30d6\u30e9\u30c3\u30af", size: "\u30d0\u30c3\u30af\u30e9\u30a4\u30f3\u6709\u308a", price: 1300, swatch: "#2b2c2f" },
  { id: "elite-td50-round", name: "\u30a8\u30ea\u30fc\u30c8\u30b0\u30ea\u30c3\u30d7 TD50", category: "elite", color: "\u30d6\u30e9\u30c3\u30af", size: "\u30d0\u30c3\u30af\u30e9\u30a4\u30f3\u7121\u3057", price: 1300, swatch: "#2b2c2f" },
  { id: "no1-43-soft", name: "NO1\u30b0\u30ea\u30c3\u30d7 43\u30b7\u30ea\u30fc\u30ba", category: "no1", color: "\u30ab\u30e9\u30fc\u9078\u629e", size: "\u30bd\u30d5\u30c8", price: 2000, swatch: "#f2f2ed" },
  { id: "no1-43-hard", name: "NO1\u30b0\u30ea\u30c3\u30d7 43\u30b7\u30ea\u30fc\u30ba", category: "no1", color: "\u30ab\u30e9\u30fc\u9078\u629e", size: "\u30cf\u30fc\u30c9", price: 2000, swatch: "#f2f2ed" },
  { id: "no1-48-soft", name: "NO1\u30b0\u30ea\u30c3\u30d7 48\u30b7\u30ea\u30fc\u30ba", category: "no1", color: "\u30ab\u30e9\u30fc\u9078\u629e", size: "\u30bd\u30d5\u30c8", price: 2000, swatch: "#e8edf5" },
  { id: "no1-48-hard", name: "NO1\u30b0\u30ea\u30c3\u30d7 48\u30b7\u30ea\u30fc\u30ba", category: "no1", color: "\u30ab\u30e9\u30fc\u9078\u629e", size: "\u30cf\u30fc\u30c9", price: 2000, swatch: "#e8edf5" },
  { id: "no1-50-soft", name: "NO1\u30b0\u30ea\u30c3\u30d7 50\u30b7\u30ea\u30fc\u30ba", category: "no1", color: "\u30ab\u30e9\u30fc\u9078\u629e", size: "\u30bd\u30d5\u30c8", price: 2000, swatch: "#eef0e9" },
  { id: "no1-50-hard", name: "NO1\u30b0\u30ea\u30c3\u30d7 50\u30b7\u30ea\u30fc\u30ba", category: "no1", color: "\u30ab\u30e9\u30fc\u9078\u629e", size: "\u30cf\u30fc\u30c9", price: 2000, swatch: "#eef0e9" },
  { id: "no1-putter-p60", name: "NO1\u30b0\u30ea\u30c3\u30d7 P60", category: "putter", color: "\u30ab\u30e9\u30fc\u9078\u629e", size: "\u30d1\u30bf\u30fc\u30b0\u30ea\u30c3\u30d7", price: 4000, swatch: "#111111" },
  { id: "no1-putter-p70", name: "NO1\u30b0\u30ea\u30c3\u30d7 P70", category: "putter", color: "\u30ab\u30e9\u30fc\u9078\u629e", size: "\u30d1\u30bf\u30fc\u30b0\u30ea\u30c3\u30d7", price: 3500, swatch: "#111111" },
  { id: "no1-putter-p80", name: "NO1\u30b0\u30ea\u30c3\u30d7 P80", category: "putter", color: "\u30ab\u30e9\u30fc\u9078\u629e", size: "\u30d1\u30bf\u30fc\u30b0\u30ea\u30c3\u30d7", price: 3500, swatch: "#111111" },
  { id: "no1-putter-p90", name: "NO1\u30b0\u30ea\u30c3\u30d7 P90", category: "putter", color: "\u30ab\u30e9\u30fc\u9078\u629e", size: "\u30d1\u30bf\u30fc\u30b0\u30ea\u30c3\u30d7", price: 3500, swatch: "#111111" },
];

const cart = new Map();
const formatter = new Intl.NumberFormat("ja-JP", { style: "currency", currency: "JPY" });

const productGrid = document.querySelector("#productGrid");
const cartList = document.querySelector("#cartList");
const subtotalEl = document.querySelector("#subtotal");
const workFeeEl = document.querySelector("#workFee");
const totalEl = document.querySelector("#total");
const form = document.querySelector("#orderForm");
const message = document.querySelector("#message");

function renderProducts(filter = "all") {
  productGrid.innerHTML = "";
  products
    .filter((product) => filter === "all" || product.category === filter)
    .forEach((product) => {
      const card = document.createElement("article");
      card.className = "product-card";
      card.innerHTML = `
        <div class="grip-swatch" style="--swatch:${product.swatch}"></div>
        <div>
          <h3>${product.name}</h3>
          <div class="meta">
            <span class="badge">${product.color}</span>
            <span class="badge">${product.size}</span>
          </div>
        </div>
        <div class="price">${formatter.format(product.price)}</div>
        <button type="button" data-id="${product.id}">\u9078\u629e\u3059\u308b</button>
      `;
      productGrid.appendChild(card);
    });
}

function getCartItems() {
  return Array.from(cart.entries()).map(([id, quantity]) => {
    const product = products.find((entry) => entry.id === id);
    return {
      id: product.id,
      name: product.name,
      color: product.color,
      size: product.size,
      unitPrice: product.price,
      quantity,
    };
  });
}

function renderCart() {
  const items = getCartItems();
  if (!items.length) {
    cartList.className = "cart-list empty";
    cartList.textContent = "\u307e\u3060\u9078\u629e\u3055\u308c\u3066\u3044\u307e\u305b\u3093";
  } else {
    cartList.className = "cart-list";
    cartList.innerHTML = "";
    items.forEach((item) => {
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <div>
          <strong>${item.name}</strong>
          <div class="empty">${item.color} / ${item.size}</div>
          <div>${formatter.format(item.unitPrice)}</div>
        </div>
        <div class="qty">
          <button type="button" data-minus="${item.id}" aria-label="\u6e1b\u3089\u3059">-</button>
          <strong>${item.quantity}</strong>
          <button type="button" data-plus="${item.id}" aria-label="\u5897\u3084\u3059">+</button>
        </div>
      `;
      cartList.appendChild(row);
    });
  }
  updateTotals();
}

function updateTotals() {
  const subtotal = getCartItems().reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const clubCount = Number(form.clubCount.value || 0);
  const workFee = clubCount * 330;
  subtotalEl.textContent = formatter.format(subtotal);
  workFeeEl.textContent = formatter.format(workFee);
  totalEl.textContent = formatter.format(subtotal + workFee);
}

function showMessage(text, type) {
  message.textContent = text;
  message.className = `message ${type}`;
}

document.querySelector(".toolbar").addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  document.querySelectorAll(".chip").forEach((chip) => chip.classList.remove("active"));
  button.classList.add("active");
  renderProducts(button.dataset.filter);
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-id]");
  if (!button) return;
  const current = cart.get(button.dataset.id) || 0;
  cart.set(button.dataset.id, current + 1);
  renderCart();
});

cartList.addEventListener("click", (event) => {
  const minus = event.target.closest("[data-minus]");
  const plus = event.target.closest("[data-plus]");
  if (plus) cart.set(plus.dataset.plus, (cart.get(plus.dataset.plus) || 0) + 1);
  if (minus) {
    const next = (cart.get(minus.dataset.minus) || 0) - 1;
    if (next <= 0) cart.delete(minus.dataset.minus);
    else cart.set(minus.dataset.minus, next);
  }
  renderCart();
});

form.clubCount.addEventListener("input", updateTotals);

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (cart.size === 0) {
    showMessage("\u30b0\u30ea\u30c3\u30d7\u30921\u3064\u4ee5\u4e0a\u9078\u629e\u3057\u3066\u304f\u3060\u3055\u3044\u3002", "error");
    return;
  }

  const payload = Object.fromEntries(new FormData(form).entries());
  payload.items = getCartItems();

  try {
    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "\u9001\u4fe1\u306b\u5931\u6557\u3057\u307e\u3057\u305f\u3002");
    cart.clear();
    form.reset();
    form.clubCount.value = 6;
    renderCart();
    showMessage(`\u6ce8\u6587\u3092\u53d7\u3051\u4ed8\u3051\u307e\u3057\u305f\u3002\u53d7\u4ed8\u756a\u53f7: ${data.id}`, "success");
  } catch (error) {
    showMessage(error.message, "error");
  }
});

renderProducts();
renderCart();
