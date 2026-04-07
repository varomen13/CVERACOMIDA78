// ========== DATOS DE PRODUCTOS CON IMÁGENES REALES ==========
const products = [
  { 
    id: 1, 
    name: "Pizza Margherita", 
    description: "Salsa de tomate, mozzarella fresca, albahaca y aceite de oliva", 
    price: 12.99, 
    category: "pizza", 
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=300&fit=crop",
    credit: "Unsplash"
  },
  { 
    id: 2, 
    name: "Pizza Pepperoni", 
    description: "Doble pepperoni, salsa de tomate, mozzarella y orégano", 
    price: 14.99, 
    category: "pizza", 
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop",
    credit: "Unsplash"
  },
  { 
    id: 3, 
    name: "Hamburguesa Clásica", 
    description: "Carne 180g, lechuga, tomate, cheddar y salsa especial", 
    price: 10.99, 
    category: "burger", 
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
    credit: "Unsplash"
  },
  { 
    id: 4, 
    name: "Hamburguesa BBQ", 
    description: "Carne, cebolla caramelizada, salsa BBQ, bacon y cheddar", 
    price: 13.49, 
    category: "burger", 
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop",
    credit: "Unsplash"
  },
  { 
    id: 5, 
    name: "Wok de Pollo Teriyaki", 
    description: "Pollo salteado, verduras frescas, salsa teriyaki y sésamo", 
    price: 15.99, 
    category: "asian", 
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop",
    credit: "Unsplash"
  },
  { 
    id: 6, 
    name: "Ramen Tonkotsu", 
    description: "Caldo de cerdo, fideos, huevo marinado, cerdo chashu y cebolla de verdeo", 
    price: 17.99, 
    category: "asian", 
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop",
    credit: "Unsplash"
  },
  { 
    id: 7, 
    name: "Coca Cola 500ml", 
    description: "Bebida gaseosa bien fría", 
    price: 2.99, 
    category: "drink", 
    image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop",
    credit: "Unsplash"
  },
  { 
    id: 8, 
    name: "Agua sin gas", 
    description: "Agua mineral 500ml", 
    price: 1.99, 
    category: "drink", 
    image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&h=300&fit=crop",
    credit: "Unsplash"
  },
];

// ========== ESTADO GLOBAL ==========
let cart = [];
let currentStep = 1;
let currentCategory = "all";

// ========== DOM ELEMENTS ==========
const productsGrid = document.getElementById("products-grid");
const cartItemsContainer = document.getElementById("cart-items");
const subtotalSpan = document.getElementById("subtotal");
const totalSpan = document.getElementById("total");
const nextBtn = document.getElementById("next-btn");
const backBtn = document.getElementById("back-btn");
const newOrderBtn = document.getElementById("new-order-btn");
const confirmMessage = document.getElementById("confirm-message");

// Pasos
const steps = document.querySelectorAll(".step");
const panels = document.querySelectorAll(".panel");

// ========== FUNCIONES ==========

// Renderizar productos con imágenes reales
function renderProducts() {
  if (!productsGrid) return;
  
  const filtered = currentCategory === "all" 
    ? products 
    : products.filter(p => p.category === currentCategory);
  
  productsGrid.innerHTML = filtered.map(product => `
    <div class="product-card" data-id="${product.id}">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-category">${getCategoryLabel(product.category)}</span>
      </div>
      <div class="product-info">
        <h3 class="product-title">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-footer">
          <span class="product-price">$${product.price.toFixed(2)}</span>
          <button class="btn-add" data-id="${product.id}">+</button>
        </div>
      </div>
    </div>
  `).join("");
  
  // Agregar event listeners a botones de agregar
  document.querySelectorAll(".btn-add").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      addToCart(id);
    });
  });
}

// Obtener etiqueta de categoría en español
function getCategoryLabel(category) {
  const labels = {
    pizza: "🍕 Pizza",
    burger: "🍔 Hamburguesa",
    asian: "🥢 Asiática",
    drink: "🥤 Bebida"
  };
  return labels[category] || category;
}

// Agregar al carrito
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  
  renderCart();
  updateTotals();
  
  // Feedback visual
  const btn = document.querySelector(`.btn-add[data-id="${productId}"]`);
  if (btn) {
    btn.textContent = "✓";
    setTimeout(() => { btn.textContent = "+"; }, 500);
  }
}

// Renderizar carrito
function renderCart() {
  if (!cartItemsContainer) return;
  
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<div class="empty-cart-message">🛒 Tu carrito está vacío</div>';
    return;
  }
  
  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <div class="cart-item-info">
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-price">$${item.price.toFixed(2)} c/u</div>
      </div>
      <div class="cart-item-controls">
        <button class="cart-qty-btn" data-action="decr" data-id="${item.id}">-</button>
        <span class="cart-item-qty">${item.quantity}</span>
        <button class="cart-qty-btn" data-action="incr" data-id="${item.id}">+</button>
        <span class="cart-item-total">$${(item.price * item.quantity).toFixed(2)}</span>
      </div>
    </div>
  `).join("");
  
  // Event listeners para botones de cantidad
  document.querySelectorAll(".cart-qty-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const action = btn.dataset.action;
      const id = parseInt(btn.dataset.id);
      updateQuantity(id, action);
    });
  });
}

// Actualizar cantidad
function updateQuantity(productId, action) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  
  if (action === "incr") {
    item.quantity++;
  } else if (action === "decr") {
    item.quantity--;
    if (item.quantity <= 0) {
      cart = cart.filter(i => i.id !== productId);
    }
  }
  
  renderCart();
  updateTotals();
}

// Actualizar totales
function updateTotals() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 0 ? 3.99 : 0;
  const total = subtotal + shipping;
  
  if (subtotalSpan) subtotalSpan.textContent = `$${subtotal.toFixed(2)}`;
  if (totalSpan) totalSpan.textContent = `$${total.toFixed(2)}`;
  
  // Actualizar shipping display
  const shippingSpan = document.getElementById("shipping");
  if (shippingSpan) shippingSpan.textContent = subtotal > 0 ? "$3.99" : "$0.00";
}

// Cambiar de paso
function goToStep(step) {
  currentStep = step;
  
  // Actualizar panels
  panels.forEach((panel, index) => {
    if (index + 1 === step) {
      panel.classList.add("active");
    } else {
      panel.classList.remove("active");
    }
  });
  
  // Actualizar steps visuales
  steps.forEach((stepEl, index) => {
    const stepNum = index + 1;
    stepEl.classList.remove("active", "completed");
    if (stepNum === currentStep) {
      stepEl.classList.add("active");
    } else if (stepNum < currentStep) {
      stepEl.classList.add("completed");
    }
  });
  
  // Mostrar/ocultar botón volver
  if (backBtn) {
    backBtn.style.display = currentStep === 1 ? "none" : "flex";
  }
  
  // Actualizar texto del botón siguiente
  if (nextBtn) {
    if (currentStep === 3) {
      nextBtn.textContent = "Confirmar pedido →";
    } else if (currentStep === 4) {
      nextBtn.style.display = "none";
      if (backBtn) backBtn.style.display = "none";
    } else {
      nextBtn.textContent = "Continuar →";
      nextBtn.style.display = "flex";
    }
  }
}

// Validar paso actual
function validateStep() {
  if (currentStep === 2 && cart.length === 0) {
    alert("⚠️ Agregá productos al carrito antes de continuar");
    return false;
  }
  
  if (currentStep === 3) {
    const name = document.getElementById("name")?.value.trim();
    const address = document.getElementById("address")?.value.trim();
    const phone = document.getElementById("phone")?.value.trim();
    
    if (!name || !address || !phone) {
      alert("⚠️ Completá todos los datos de entrega");
      return false;
    }
  }
  
  return true;
}

// Avanzar de paso
function nextStep() {
  if (!validateStep()) return;
  
  if (currentStep === 3) {
    // Confirmar pedido
    confirmOrder();
  } else if (currentStep < 4) {
    goToStep(currentStep + 1);
  }
}

// Volver de paso
function backStep() {
  if (currentStep > 1) {
    goToStep(currentStep - 1);
  }
}

// Confirmar pedido
function confirmOrder() {
  const name = document.getElementById("name")?.value.trim() || "Cliente";
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 3.99;
  
  if (confirmMessage) {
    confirmMessage.innerHTML = `${name}, tu pedido por <strong>$${total.toFixed(2)}</strong> fue recibido.<br>Llega en 30-45 min.`;
  }
  
  goToStep(4);
}

// Nuevo pedido (resetear todo)
function newOrder() {
  cart = [];
  currentStep = 1;
  currentCategory = "all";
  
  renderCart();
  updateTotals();
  renderProducts();
  goToStep(1);
  
  // Resetear formulario
  const form = document.getElementById("delivery-form");
  if (form) form.reset();
  
  // Resetear filtros activos
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.remove("active");
    if (btn.dataset.category === "all") btn.classList.add("active");
  });
}

// ========== INICIALIZACIÓN ==========
function init() {
  renderProducts();
  renderCart();
  updateTotals();
  goToStep(1);
  
  // Event listeners de navegación
  if (nextBtn) nextBtn.addEventListener("click", nextStep);
  if (backBtn) backBtn.addEventListener("click", backStep);
  if (newOrderBtn) newOrderBtn.addEventListener("click", newOrder);
  
  // Filtros
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.dataset.category;
      renderProducts();
    });
  });
  
  // Click en steps para navegar (opcional)
  steps.forEach((stepEl, index) => {
    stepEl.addEventListener("click", () => {
      const targetStep = index + 1;
      if (targetStep < currentStep) {
        goToStep(targetStep);
      } else if (targetStep === currentStep + 1 && validateStep()) {
        goToStep(targetStep);
      }
    });
  });
}

// Iniciar app
init();