// === script.js ===

// Загружаем корзину из localStorage (если есть)
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// === Добавление книги в корзину ===
function addToCart(title, price, image) {
  const existing = cart.find(item => item.title === title);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ title, price, image, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`📚 "${title}" добавлена в корзину!`);
}

// === Отображение корзины ===
function displayCart() {
  const container = document.getElementById("cart-items");
  const totalElem = document.getElementById("total");

  if (!container || !totalElem) return;

  cart = JSON.parse(localStorage.getItem("cart")) || [];
  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = `<p class="empty">🛒 Ваша корзина пуста.</p>`;
    totalElem.textContent = "Итого: 0 KGS";
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <img src="${item.image}" alt="${item.title}">
      <div class="item-info">
        <h3>${item.title}</h3>
        <p>${item.price} KGS × ${item.quantity}</p>
      </div>
      <div class="item-actions">
        <button class="btn minus" onclick="decreaseQuantity(${index})">➖</button>
        <button class="btn plus" onclick="increaseQuantity(${index})">➕</button>
        <button class="btn danger" onclick="removeFromCart(${index})">🗑️</button>
      </div>
    `;

    container.appendChild(div);
  });

  totalElem.textContent = `Итого: ${total} KGS`;
}

// === Управление корзиной ===
function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

function clearCart() {
  if (confirm("Очистить всю корзину?")) {
    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
  }
}

function increaseQuantity(index) {
  cart[index].quantity++;
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

function decreaseQuantity(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity--;
  } else {
    if (confirm(`Удалить "${cart[index].title}" из корзины?`)) {
      cart.splice(index, 1);
    }
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// === Оформление заказа ===
function placeOrder() {
  cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    alert("Корзина пуста!");
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  localStorage.removeItem("cart");

  alert(`✅ Оплата прошла успешно! Сумма заказа: ${total} KGS`);
  window.location.href = "index.html";
}

// === Инициализация ===
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("cart-items")) displayCart();
});
// === Оплата — Анимация карты и ввод данных ===

const card = document.getElementById("credit-card");

function flipCard(showBack) {
  if (!card) return;
  card.style.transform = showBack ? "rotateY(180deg)" : "rotateY(0)";
}

function updateName(value) {
  const nameField = document.getElementById("display-name");
  if (nameField) nameField.textContent = value || "ИМЯ ВЛАДЕЛЬЦА";
}

function updateNumber(input) {
  const display = document.getElementById("display-number");
  let value = input.value.replace(/\D/g, "").substring(0, 16);
  input.value = value.replace(/(.{4})/g, "$1 ").trim();
  if (display) display.textContent = input.value || "#### #### #### ####";
}

function updateExp(input) {
  const display = document.getElementById("display-exp");
  let value = input.value.replace(/\D/g, "").substring(0, 4);
  if (value.length > 2) value = value.slice(0, 2) + "/" + value.slice(2);
  input.value = value;
  if (display) display.textContent = value || "MM/YY";
}

function updateCVV(value) {
  const display = document.getElementById("display-cvv");
  if (display) display.textContent = value || "###";
}

function handlePayment(e) {
  e.preventDefault();
  alert("✅ Оплата успешно проведена!");
  e.target.reset();
  flipCard(false);
}
// Анимация переворота карты
function flipCard(flip) {
  const card = document.getElementById("credit-card");
  if (flip) {
    card.style.transform = "rotateY(180deg)";
  } else {
    card.style.transform = "rotateY(0deg)";
  }
}

// Обновление имени
function updateName(value) {
  document.getElementById("display-name").textContent = value || "ИМЯ ВЛАДЕЛЬЦА";
}

// Обновление номера карты
function updateNumber(input) {
  let value = input.value.replace(/\D/g, "");
  value = value.replace(/(\d{4})(?=\d)/g, "$1 ");
  input.value = value;
  document.getElementById("display-number").textContent =
    value || "#### #### #### ####";
}

// Обновление срока действия
function updateExp(input) {
  let value = input.value.replace(/\D/g, "");
  if (value.length >= 3)
    value = value.slice(0, 2) + "/" + value.slice(2, 4);
  input.value = value;
  document.getElementById("display-exp").textContent = value || "MM/YY";
}

// Обновление CVV
function updateCVV(value) {
  document.getElementById("display-cvv").textContent = value || "***";
}

// Имитируем успешную оплату
function handlePayment(e) {
  e.preventDefault();
  alert("✅ Оплата успешно проведена!");
}
