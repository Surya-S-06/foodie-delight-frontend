// ============================================
// SHARED CART LOGIC - USE EVERYWHERE
// ============================================

// API_BASE_URL is loaded from config.js (must be included before this file)
const API_URL = `${API_BASE_URL}/api`;
let cart = [];

// Load cart from localStorage
function loadCart() {
  const savedCart = localStorage.getItem('cart');
  if (savedCart) {
    try {
      cart = JSON.parse(savedCart);
    } catch (error) {
      console.error('Error loading cart:', error);
      cart = [];
    }
  }
  updateCartUI();
  return cart;
}

// Save cart to localStorage
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartUI();
}

// Add to cart
function addToCart(foodId, foodName, price, imageUrl, type) {
  const existing = cart.find(item => item.foodId === foodId);
  
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      foodId,
      foodName,
      price: parseFloat(price),
      imageUrl,
      type,
      quantity: 1,
      hotelId: 1,
      hotelName: 'Foodie Delight'
    });
  }
  
  saveCart();
  showToast(`${foodName} added to cart!`);
  
  // Refresh food displays to update buttons
  if (typeof displayFoodItems === 'function') displayFoodItems();
  if (typeof renderPremiumFoods === 'function') renderPremiumFoods();
}

// Update food quantity (from food card)
function updateFoodQuantity(foodId, change) {
  const cartItem = cart.find(item => item.foodId === foodId);
  
  if (cartItem) {
    cartItem.quantity += change;
    
    if (cartItem.quantity <= 0) {
      const index = cart.findIndex(item => item.foodId === foodId);
      cart.splice(index, 1);
    }
    
    saveCart();
    
    // Refresh food displays to update buttons
    if (typeof displayFoodItems === 'function') displayFoodItems();
    if (typeof renderPremiumFoods === 'function') renderPremiumFoods();
  }
}

// Get quantity for a food item
function getCartQuantity(foodId) {
  const cartItem = cart.find(item => item.foodId === foodId);
  return cartItem ? cartItem.quantity : 0;
}

// Update cart UI (badge count)
function updateCartUI() {
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  const cartCountElements = document.querySelectorAll('#cartCount, .cart-count');
  cartCountElements.forEach(el => {
    el.textContent = cartCount;
    if (cartCount === 0) {
      el.classList.add('hidden');
    } else {
      el.classList.remove('hidden');
    }
  });
}

// Show toast notification
function showToast(message) {
  // Remove existing toasts
  document.querySelectorAll('.toast').forEach(t => t.remove());
  
  const toast = document.createElement('div');
  toast.className = 'toast fixed bottom-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50';
  toast.style.animation = 'fadeIn 0.3s ease-out';
  toast.textContent = message;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease-out';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Get current time slot
function getCurrentTimeSlot() {
  const hour = new Date().getHours();
  if (hour >= 6 && hour < 11) return 'breakfast';
  if (hour >= 11 && hour < 16) return 'lunch';
  if (hour >= 16 && hour < 20) return 'evening';
  return 'dinner';
}

// Check if food is available now
function isFoodAvailableNow(timeSlot) {
  const currentSlot = getCurrentTimeSlot();
  return timeSlot === currentSlot;
}

// Generate Add to Cart button HTML
function generateCartButtonHTML(food, isAvailable = true) {
  const quantity = getCartQuantity(food.id);
  
  if (!isAvailable) {
    return `
      <button disabled class="w-full py-3 bg-gray-300 text-gray-500 rounded-lg font-bold cursor-not-allowed">
        Not Available
      </button>
    `;
  }
  
  if (quantity > 0) {
    return `
      <div class="flex items-center justify-center gap-4 bg-primary text-white rounded-lg py-3">
        <button onclick="updateFoodQuantity(${food.id}, -1)" class="hover:bg-white hover:text-primary rounded-full p-1 transition-colors">
          <span class="material-symbols-outlined">remove</span>
        </button>
        <span class="font-bold text-lg min-w-[30px] text-center">${quantity}</span>
        <button onclick="updateFoodQuantity(${food.id}, 1)" class="hover:bg-white hover:text-primary rounded-full p-1 transition-colors">
          <span class="material-symbols-outlined">add</span>
        </button>
      </div>
    `;
  }
  
  return `
    <button onclick="addToCart(${food.id}, '${food.name.replace(/'/g, "\\'")}', ${food.price}, '${food.image_url || ''}', '${food.type}')" 
      class="w-full py-3 bg-primary hover:bg-primary/90 text-white rounded-lg font-bold transition-all">
      Add to Cart
    </button>
  `;
}

// Initialize cart on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadCart);
} else {
  loadCart();
}
