
let cart = [];

function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ name, price, quantity: 1 });
  }

  updateCart();
}

function changeQuantity(name, amount) {
  const item = cart.find(item => item.name === name);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(item => item.name !== name);
  }

  updateCart();
}

function updateCart() {
  const container = document.getElementById("cart-items");
  const totalElement = document.getElementById("total");

  if (cart.length === 0) {
    container.innerHTML = "Your cart is empty. Add something delicious!";
    totalElement.textContent = "0";
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-row">
      <span>${item.name}</span>
      <span>₹${item.price * item.quantity}</span>
      <div>
        <button onclick="changeQuantity('${item.name}', -1)">−</button>
        ${item.quantity}
        <button onclick="changeQuantity('${item.name}', 1)">+</button>
      </div>
    </div>
  `).join("");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  totalElement.textContent = total;
}

function checkout() {
  if (cart.length === 0) {
    alert("Please add some delicious food first!");
    return;
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  alert(
    "🎉 Thank you for ordering from Keshav Special Hut!\n" +
    "Your demo order total is ₹" + total
  );

  cart = [];
  updateCart();
}
  