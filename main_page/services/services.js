

// ✅ Service Cart Code
const cartItems = new Map();

function addToCart(id, name, price) {
  if (cartItems.has(id)) {
    alert(`"${name}" service is already in your cart.`);
    return;
  }

  cartItems.set(id, { name, price });

  const cartList = document.getElementById("cartList");
  const li = document.createElement("li");
  li.id = id;
  li.innerHTML = `
    ${name} - ₹${price}
    <button class="remove-btn" onclick="removeFromCart('${id}')">Remove</button>
  `;
  cartList.appendChild(li);
  updateTotal();
}

function removeFromCart(id) {
  cartItems.delete(id);
  const item = document.getElementById(id);
  if (item) item.remove();
  updateTotal();
}

function updateTotal() {
  let total = 0;
  cartItems.forEach(item => {
    total += item.price;
  });
  document.getElementById("totalPrice").innerText = `Total: ₹${total}`;
}

function prepareFormData() {
  if (cartItems.size === 0) {
    alert("Please select at least one service before submitting.");
    event.preventDefault();
    return false;
  }

  let allServices = [];
  cartItems.forEach(item => {
    allServices.push(`${item.name} - ₹${item.price}`);
  });

  document.getElementById("serviceInput").value = allServices.join(", ");
  setTimeout(() => {
    document.getElementById("confirmation").style.display = "block";
  }, 500);
}

function filterServices(category) {
  const cards = document.querySelectorAll('.service-card');
  cards.forEach(card => {
    const cardCategory = card.getAttribute('data-category');
    card.style.display = (category === 'all' || cardCategory === category) ? 'flex' : 'none';
  });
}

document.getElementById("searchInput").addEventListener("input", function () {
  const value = this.value.toLowerCase();
  const cards = document.querySelectorAll('.service-card');
  cards.forEach(card => {
    const name = card.querySelector("h3").textContent.toLowerCase();
    card.style.display = name.includes(value) ? 'flex' : 'none';
  });
});
