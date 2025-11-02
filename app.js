(() => {
  // ===== Product Data =====
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 79.99,
      quantity: 0,
      emoji: "🎧",
    },
    { id: 2, name: "Smart Watch", price: 199.99, quantity: 0, emoji: "⌚" },
    { id: 3, name: "Laptop Stand", price: 49.99, quantity: 0, emoji: "💻" },
    {
      id: 4,
      name: "Mechanical Keyboard",
      price: 129.99,
      quantity: 0,
      emoji: "⌨️",
    },
  ];

  // ===== DOM Elements =====
  const loginSection = document.getElementById("login-section");
  const appContainer = document.getElementById("app-container");
  const loginForm = document.getElementById("login-form");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const emailError = document.getElementById("email-error");
  const passwordError = document.getElementById("password-error");
  const productGrid = document.getElementById("product-grid");
  const cartBadge = document.getElementById("cart-badge");
  const cartButton = document.getElementById("cart-button");
  const cartModal = document.getElementById("cart-modal");
  const closeModalBtn = document.getElementById("close-modal");
  const cartItemsContainer = document.getElementById("cart-items");
  const cartTotalPrice = document.getElementById("cart-total-price");
  const themeToggle = document.getElementById("theme-toggle");

  // ===== Utility Functions =====

  // Email validation using regex
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  function loadTheme() {
    try {
      const savedTheme = localStorage.getItem("theme") || "light";
      document.documentElement.setAttribute("data-theme", savedTheme);
      console.log("[Theme] Loaded theme:", savedTheme);
    } catch (error) {
      console.error("[Theme] Error loading theme:", error);
    }
  }

  function toggleTheme() {
    const currentTheme =
      document.documentElement.getAttribute("data-theme") || "light";
    const newTheme = currentTheme === "light" ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", newTheme);

    try {
      localStorage.setItem("theme", newTheme);
      console.log("[Theme] Switched to:", newTheme);
    } catch (error) {
      console.error("[Theme] Error saving theme:", error);
    }
  }

  // Load cart from localStorage
  function loadCart() {
    try {
      const savedCart = localStorage.getItem("shoppingCart");
      if (savedCart) {
        const cartData = JSON.parse(savedCart);
        products.forEach((product) => {
          const savedProduct = cartData.find((p) => p.id === product.id);
          if (savedProduct) {
            product.quantity = savedProduct.quantity;
          }
        });
        console.log("[Cart] Loaded from localStorage");
      }
    } catch (error) {
      console.error("[Cart] Error loading from localStorage:", error);
    }
  }

  // Save cart to localStorage
  function saveCart() {
    try {
      const cartData = products.map((p) => ({
        id: p.id,
        quantity: p.quantity,
      }));
      localStorage.setItem("shoppingCart", JSON.stringify(cartData));
      console.log("[Cart] Saved to localStorage");
    } catch (error) {
      console.error("[Cart] Error saving to localStorage:", error);
    }
  }

  // Calculate total items in cart
  function getTotalCartItems() {
    return products.reduce((total, product) => total + product.quantity, 0);
  }

  // Calculate total price
  function getTotalPrice() {
    return products.reduce(
      (total, product) => total + product.price * product.quantity,
      0
    );
  }

  // Update cart badge
  function updateCartBadge() {
    const total = getTotalCartItems();
    cartBadge.textContent = total;
    // Trigger animation by removing and re-adding animation class
    cartBadge.style.animation = "none";
    setTimeout(() => {
      cartBadge.style.animation = "";
    }, 10);
  }

  // ===== Login Functionality =====
  function validateLoginForm(email, password) {
    let isValid = true;

    // Email validation
    if (!email) {
      emailError.textContent = "Email is required";
      isValid = false;
    } else if (!isValidEmail(email)) {
      emailError.textContent = "Please enter a valid email address";
      isValid = false;
    } else {
      emailError.textContent = "";
    }

    // Password validation
    if (!password) {
      passwordError.textContent = "Password is required";
      isValid = false;
    } else if (password.length < 6) {
      passwordError.textContent = "Password must be at least 6 characters";
      isValid = false;
    } else {
      passwordError.textContent = "";
    }

    return isValid;
  }

  function handleLogin(event) {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (validateLoginForm(email, password)) {
      // Simulate successful login
      currentUser = { email };
      console.log("[Login] Success:", email);

      // Hide login, show app
      loginSection.hidden = true;
      appContainer.hidden = false;

      // Load cart and render products
      loadCart();
      renderProducts();
      updateCartBadge();
    }
  }

  // ===== Product Rendering =====

  function renderProducts() {
    productGrid.innerHTML = "";

    products.forEach((product) => {
      const card = document.createElement("article");
      card.className = "product-card";

      card.innerHTML = `
        <div class="product-image">${product.emoji}</div>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-price">$${product.price.toFixed(2)}</p>
        <div class="quantity-controls">
          <button class="quantity-btn" data-id="${
            product.id
          }" data-action="decrease" aria-label="Decrease quantity">−</button>
          <span class="quantity-display" id="quantity-${product.id}">${
        product.quantity
      }</span>
          <button class="quantity-btn" data-id="${
            product.id
          }" data-action="increase" aria-label="Increase quantity">+</button>
        </div>
      `;

      productGrid.appendChild(card);
    });

    // Add event listeners to quantity buttons
    document.querySelectorAll(".quantity-btn").forEach((btn) => {
      btn.addEventListener("click", handleQuantityChange);
      // Keyboard accessibility
      btn.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          handleQuantityChange(e);
        }
      });
    });
  }

  // ===== Quantity Management =====

  function handleQuantityChange(event) {
    const productId = Number.parseInt(event.currentTarget.dataset.id);
    const action = event.currentTarget.dataset.action;

    const product = products.find((p) => p.id === productId);
    if (!product) return;

    if (action === "increase") {
      product.quantity++;
      console.log(
        `[Cart] Added ${product.name}, new quantity: ${product.quantity}`
      );
    } else if (action === "decrease" && product.quantity > 0) {
      product.quantity--;
      console.log(
        `[Cart] Removed ${product.name}, new quantity: ${product.quantity}`
      );
    }

    // Update UI
    const quantityDisplay = document.getElementById(`quantity-${productId}`);
    if (quantityDisplay) {
      quantityDisplay.textContent = product.quantity;
    }

    updateCartBadge();
    saveCart();
  }

  // ===== Cart Modal =====

  function renderCartModal() {
    const itemsInCart = products.filter((p) => p.quantity > 0);

    if (itemsInCart.length === 0) {
      cartItemsContainer.innerHTML =
        '<p class="cart-empty">Your cart is empty</p>';
      cartTotalPrice.textContent = "$0.00";
      return;
    }

    cartItemsContainer.innerHTML = itemsInCart
      .map(
        (product) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <div class="cart-item-name">${product.name}</div>
          <div class="cart-item-quantity">Quantity: ${product.quantity}</div>
        </div>
        <div class="cart-item-price">$${(
          product.price * product.quantity
        ).toFixed(2)}</div>
      </div>
    `
      )
      .join("");

    cartTotalPrice.textContent = `$${getTotalPrice().toFixed(2)}`;
  }

  function openCartModal() {
    renderCartModal();
    cartModal.hidden = false;
    console.log("[Cart] Modal opened");
  }

  function closeCartModal() {
    cartModal.hidden = true;
    console.log("[Cart] Modal closed");
  }

  // ===== Event Listeners =====

  loginForm.addEventListener("submit", handleLogin);

  cartButton.addEventListener("click", openCartModal);

  closeModalBtn.addEventListener("click", closeCartModal);

  // Close modal when clicking outside
  cartModal.addEventListener("click", (e) => {
    if (e.target === cartModal) {
      closeCartModal();
    }
  });

  // Keyboard accessibility for modal
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !cartModal.hidden) {
      closeCartModal();
    }
  });

  themeToggle.addEventListener("click", toggleTheme);

  // ===== Initialization =====
  loadTheme();
  console.log("[App] Shopping cart initialized");
})();
