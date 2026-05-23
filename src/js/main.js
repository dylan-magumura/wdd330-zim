import { getLocalStorage } from "./utils.mjs";

function updateCartCount() {
  const cartItems = getLocalStorage("so-cart") || [];
  const count = cartItems.length;

  const cartIcon = document.querySelector(".cart a");
  if (!cartIcon) return;

  // Remove existing badge if present
  const existing = cartIcon.querySelector(".cart-count");
  if (existing) existing.remove();

  if (count > 0) {
    const badge = document.createElement("sup");
    badge.classList.add("cart-count");
    badge.textContent = count;
    cartIcon.appendChild(badge);
  }
}

updateCartCount();