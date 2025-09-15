function addToCart(product, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ product, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(product + " added to cart!");
}

function displayCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let cartItems = document.getElementById("cart-items");
  let total = 0;

  cartItems.innerHTML = "";
  cart.forEach((item) => {
    total += item.price;
    let li = document.createElement("li");
    li.textContent = `${item.product} - $${item.price}`;
    cartItems.appendChild(li);
  });

  if (document.getElementById("total")) {
    document.getElementById("total").textContent = "Total: $" + total;
  }
}

if (document.getElementById("cart-items")) {
  displayCart();
}

// Checkout confirmation
function submitOrder(event) {
  event.preventDefault();
  document.getElementById("order-message").textContent = "✅ Your order has been placed successfully!";
  document.querySelector(".checkout form").reset();
  localStorage.removeItem("cart"); // clear cart
}

// Contact confirmation
function submitContact(event) {
  event.preventDefault();
  document.getElementById("contact-message").textContent = "✅ Your message has been sent successfully!";
  document.querySelector(".contact form").reset();
}
