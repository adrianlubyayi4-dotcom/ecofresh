// EcoFresh Organics JavaScript: menu, cart and contact form
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".year").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Mobile navigation menu
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      const opened = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(opened));
    });
  }

  // Shopping cart uses localStorage so items remain after refreshing this browser.
  const cartBox = document.getElementById("cartItems");
  if (cartBox) {
    let cart = [];
    try { cart = JSON.parse(localStorage.getItem("ecoFreshCart")) || []; if (!Array.isArray(cart)) cart = []; }
    catch (error) { cart = []; }

    const count = document.getElementById("cartCount");
    const totalBox = document.getElementById("cartTotal");
    const clearButton = document.getElementById("clearCart");
    const money = value => "UGX " + Number(value).toLocaleString("en-UG");

    function renderCart() {
      cartBox.innerHTML = "";
      let total = 0;
      if (cart.length === 0) {
        cartBox.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
      } else {
        cart.forEach(function (item, index) {
          total += item.price;
          const row = document.createElement("div");
          row.className = "cart-row";
          const details = document.createElement("div");
          const name = document.createElement("strong");
          name.textContent = item.name;
          const price = document.createElement("small");
          price.textContent = money(item.price);
          details.append(name, price);
          const remove = document.createElement("button");
          remove.className = "remove-item";
          remove.type = "button";
          remove.textContent = "Remove";
          remove.setAttribute("aria-label", "Remove " + item.name);
          remove.addEventListener("click", function () {
            cart.splice(index, 1);
            localStorage.setItem("ecoFreshCart", JSON.stringify(cart));
            renderCart();
          });
          row.append(details, remove);
          cartBox.appendChild(row);
        });
      }
      count.textContent = cart.length;
      totalBox.textContent = money(total);
    }

    document.querySelectorAll(".add-to-cart").forEach(function (button) {
      button.addEventListener("click", function () {
        const name = button.dataset.name;
        const price = Number(button.dataset.price);
        if (!name || !Number.isFinite(price)) return;
        cart.push({ name: name, price: price });
        localStorage.setItem("ecoFreshCart", JSON.stringify(cart));
        renderCart();
      });
    });
    clearButton.addEventListener("click", function () {
      cart = [];
      localStorage.setItem("ecoFreshCart", JSON.stringify(cart));
      renderCart();
    });
    renderCart();
  }

  // Front-end contact form validation and demonstration message.
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!contactForm.checkValidity()) { contactForm.reportValidity(); return; }
      const name = document.getElementById("fullName").value.trim();
      document.getElementById("formFeedback").textContent =
        "Thank you, " + name + "! Your details have been checked. Please email or call us to ensure your message reaches the company.";
      contactForm.reset();
    });
  }
});