// Example: Highlight active nav link automatically
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".nav-links a");
  links.forEach(link => {
    if (link.href === window.location.href) {
      link.classList.add("active");
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  // Highlight active nav link
  const links = document.querySelectorAll(".nav-links a");
  links.forEach(link => {
    if (link.href === window.location.href) {
      link.classList.add("active");
    }
  });

  // Shopping cart
  const cartList = document.getElementById("cart-list");
  const addToCartButtons = document.querySelectorAll(".add-to-cart");

  if (cartList && addToCartButtons) {
    addToCartButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const itemName = btn.dataset.item;
        const li = document.createElement("li");
        li.textContent = itemName;
        cartList.appendChild(li);
      });
    });
  }
});
