// app.js uses shared cart from cart-shared.js
// Remove duplicate definitions

let allFoodItems = [];
let currentCategory = 'all';
let currentSearch = '';
let currentType = null;
let currentSort = null;

// Coupons from home page
const COUPONS = [
  {
    code: 'FIRST100',
    type: 'flat',
    value: 100,
    minOrder: 299,
    description: 'Flat ₹100 OFF on orders above ₹299'
  },
  {
    code: 'FREEDEL',
    type: 'delivery',
    value: 0,
    minOrder: 199,
    description: 'Free Delivery on orders above ₹199'
  },
  {
    code: 'WELCOME20',
    type: 'percentage',
    value: 20,
    maxDiscount: 150,
    minOrder: 0,
    description: '20% Cashback up to ₹150 on first order'
  }
];

let appliedCoupon = null;

// Get current time slot
function getCurrentTimeSlot() {
  const hour = new Date().getHours();
  if (hour >= 6 && hour < 11) return 'breakfast';
  if (hour >= 11 && hour < 16) return 'lunch';
  if (hour >= 16 && hour < 19) return 'evening';
  return 'dinner';
}

// Get URL parameter
function getUrlParameter(name) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(name);
}

// Load food items from API
async function loadFoodItems() {
  try {
    showLoading(true);
    
    // Check for filters from URL
    const typeParam = getUrlParameter('type');
    const sortParam = getUrlParameter('sort');
    
    currentType = typeParam;
    currentSort = sortParam;
    
    // Fetch all food items from Foodie Delight
    const response = await fetch(`${API_URL}/food`);
    
    if (!response.ok) throw new Error('Failed to fetch food items');
    
    allFoodItems = await response.json();
    
    // Check for search query from URL
    const searchParam = getUrlParameter('search');
    if (searchParam) {
      currentSearch = searchParam;
    }
    
    // Check for category filter from URL
    const categoryParam = getUrlParameter('category');
    if (categoryParam) {
      currentCategory = categoryParam;
    } else {
      currentCategory = 'all';
    }
    
    updateCategoryButtons();
    displayFoodItems();
    updateTimeSlotMessage();
    showLoading(false);
    
  } catch (error) {
    console.error('Error loading food items:', error);
    showLoading(false);
    showEmptyState(true);
  }
}

// Update time slot message
function updateTimeSlotMessage() {
  const timeSlotEl = document.getElementById('currentTimeSlot');
  if (!timeSlotEl) return;
  
  if (currentSearch) {
    timeSlotEl.textContent = `Search results for "${currentSearch}"`;
    return;
  }
  
  if (currentType === 'veg') {
    timeSlotEl.textContent = '🟢 Pure Vegetarian Menu';
    return;
  }
  
  if (currentType === 'non-veg') {
    timeSlotEl.textContent = '🔴 Non-Vegetarian Menu';
    return;
  }
  
  if (currentSort === 'rating') {
    timeSlotEl.textContent = '⭐ Top Rated Items';
    return;
  }
  
  if (currentSort === 'delivery') {
    timeSlotEl.textContent = '⚡ Fast Delivery Items';
    return;
  }
  
  if (currentCategory !== 'all') {
    const categoryNames = {
      breakfast: '🌅 Breakfast Menu (6 AM - 11 AM)',
      lunch: '🍛 Lunch Menu (11 AM - 4 PM)',
      evening: '☕ Evening Snacks (4 PM - 7 PM)',
      dinner: '🌙 Dinner Menu (7 PM - 11 PM)'
    };
    timeSlotEl.textContent = categoryNames[currentCategory] || 'Browse our delicious selection';
    return;
  }
  
  timeSlotEl.textContent = 'Authentic Madurai flavors, delivered fresh to your door';
}

// Cart functions moved to cart-shared.js
// addToCart, saveCart, loadCart, updateCartUI, showToast now shared

// Show/hide loading state
function showLoading(show) {
  const loadingState = document.getElementById('loadingState');
  const container = document.getElementById('foodItemsContainer');
  
  if (loadingState) {
    loadingState.classList.toggle('hidden', !show);
  }
  if (container && show) {
    container.innerHTML = '';
  }
}

// Show/hide empty state
function showEmptyState(show) {
  const emptyState = document.getElementById('emptyState');
  if (emptyState) {
    emptyState.classList.toggle('hidden', !show);
  }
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
      hotelId: 1, // Default hotel
      hotelName: 'Foodie Delight'
    });
  }
  
  saveCart();
  updateCartUI();
  showToast(`${foodName} added to cart!`);
}

// Save cart to localStorage
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCart() {
  const savedCart = localStorage.getItem('cart');
  if (savedCart) {
    try {
      cart = JSON.parse(savedCart);
      updateCartUI();
    } catch (error) {
      console.error('Error loading cart:', error);
      cart = [];
    }
  }
}

// Update cart UI
function updateCartUI() {
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  const cartCountEl = document.getElementById('cartCount');
  const cartTotalEl = document.getElementById('cartTotal');
  
  if (cartCountEl) {
    cartCountEl.textContent = cartCount;
    cartCountEl.classList.toggle('hidden', cartCount === 0);
  }
  
  if (cartTotalEl) {
    cartTotalEl.textContent = `₹${cartTotal.toFixed(0)}`;
  }
}

// Show cart modal
function showCart() {
  if (cart.length === 0) {
    showToast('Your cart is empty!');
    return;
  }
  
  const modal = document.getElementById('cartModal');
  if (modal) {
    modal.classList.remove('hidden');
    displayCartItems();
  }
}

// Close cart modal
function closeCart() {
  const modal = document.getElementById('cartModal');
  if (modal) {
    modal.classList.add('hidden');
  }
}

// Display cart items
function displayCartItems() {
  const container = document.getElementById('cartItems');
  if (!container) return;
  
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="text-center py-8">
        <span class="material-symbols-outlined text-6xl text-gray-300 mb-4">shopping_cart</span>
        <p class="text-gray-500">Your cart is empty</p>
      </div>
    `;
    return;
  }
  
  container.innerHTML = cart.map((item, index) => `
    <div class="flex gap-4 border-b pb-4 mb-4 last:border-b-0">
      ${item.imageUrl ? `
        <img src="${item.imageUrl}" alt="${item.foodName}" class="w-20 h-20 object-cover rounded-lg flex-shrink-0">
      ` : `
        <div class="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
          <span class="material-symbols-outlined text-gray-400">restaurant</span>
        </div>
      `}
      <div class="flex-1 min-w-0">
        <h4 class="font-bold text-gray-900 truncate">${item.foodName}</h4>
        <p class="text-sm text-gray-600 truncate">${item.hotelName}</p>
        <p class="text-sm font-bold text-primary mt-1">₹${item.price.toFixed(0)} × ${item.quantity}</p>
      </div>
      <div class="flex flex-col items-end justify-between">
        <button onclick="removeFromCart(${index})" class="text-red-600 hover:text-red-700 p-1">
          <span class="material-symbols-outlined text-xl">delete</span>
        </button>
        <div class="flex items-center gap-2 bg-gray-100 rounded-lg">
          <button onclick="updateQuantity(${index}, -1)" class="px-2 py-1 hover:bg-gray-200 rounded-l-lg">
            <span class="material-symbols-outlined text-sm">remove</span>
          </button>
          <span class="font-bold px-2">${item.quantity}</span>
          <button onclick="updateQuantity(${index}, 1)" class="px-2 py-1 hover:bg-gray-200 rounded-r-lg">
            <span class="material-symbols-outlined text-sm">add</span>
          </button>
        </div>
      </div>
    </div>
  `).join('');
  
  updateCartUI();
  updateCartSummary();
}

// Update quantity
function updateQuantity(index, change) {
  if (index < 0 || index >= cart.length) return;
  
  cart[index].quantity += change;
  
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }
  
  saveCart();
  displayCartItems();
  updateCartUI();
  
  if (cart.length === 0) {
    closeCart();
  }
}

// Remove from cart
function removeFromCart(index) {
  if (index < 0 || index >= cart.length) return;
  
  cart.splice(index, 1);
  saveCart();
  displayCartItems();
  updateCartUI();
  
  if (cart.length === 0) {
    closeCart();
  }
}

// Proceed to checkout
function proceedToCheckout() {
  // Check if user is logged in
  checkAuthStatus().then(isAuthenticated => {
    if (isAuthenticated) {
      // User is logged in, proceed to checkout
      window.location.href = 'checkout.html';
    } else {
      // User not logged in, show auth modal
      closeCart();
      showAuthModal();
    }
  });
}

// Check authentication status
async function checkAuthStatus() {
  try {
    const response = await fetch(`${API_URL}/auth/status`, {
      credentials: 'include'
    });
    const data = await response.json();
    return data.authenticated || false;
  } catch (error) {
    console.error('Error checking auth status:', error);
    return false;
  }
}

// Show auth modal
function showAuthModal() {
  const modal = document.getElementById('authModal');
  if (modal) {
    modal.classList.remove('hidden');
  }
}

// Close auth modal
function closeAuthModal() {
  const modal = document.getElementById('authModal');
  if (modal) {
    modal.classList.add('hidden');
  }
}

// Show login form
function showLoginForm() {
  closeAuthModal();
  localStorage.setItem('authRedirect', 'checkout.html');
  window.location.href = 'auth.html';
}

// Show signup form
function showSignupForm() {
  closeAuthModal();
  localStorage.setItem('authRedirect', 'checkout.html');
  window.location.href = 'auth.html#signup';
}

// showToast moved to cart-shared.js

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  loadFoodItems();
  
  // Update time slot message every minute
  setInterval(updateTimeSlotMessage, 60000);
});


// ============================================
// AUTHENTICATION & USER SESSION MANAGEMENT
// ============================================

// Check authentication status and update UI
async function checkAuthStatus() {
  try {
    const response = await fetch(`${API_URL}/auth/status`, {
      credentials: 'include'
    });
    const data = await response.json();
    
    if (data.authenticated && data.user) {
      // User is logged in
      showUserProfile(data.user);
    } else {
      // User is not logged in
      showSignInButton();
    }
  } catch (error) {
    console.error('Auth check error:', error);
    showSignInButton();
  }
}

// Show user profile dropdown
function showUserProfile(user) {
  const signInBtn = document.getElementById('signInBtn');
  const profileDropdown = document.getElementById('profileDropdown');
  
  if (signInBtn) signInBtn.classList.add('hidden');
  if (profileDropdown) {
    profileDropdown.classList.remove('hidden');
    
    // Update profile info
    const userName = document.getElementById('userName');
    const profileName = document.getElementById('profileName');
    const profileEmail = document.getElementById('profileEmail');
    
    if (userName) userName.textContent = user.name.split(' ')[0]; // First name only
    if (profileName) profileName.textContent = user.name;
    if (profileEmail) profileEmail.textContent = user.email;
  }
}

// Show sign in button
function showSignInButton() {
  const signInBtn = document.getElementById('signInBtn');
  const profileDropdown = document.getElementById('profileDropdown');
  
  if (signInBtn) signInBtn.classList.remove('hidden');
  if (profileDropdown) profileDropdown.classList.add('hidden');
}

// Toggle profile menu
function toggleProfileMenu() {
  const menu = document.getElementById('profileMenu');
  if (menu) {
    menu.classList.toggle('hidden');
  }
}

// Close profile menu when clicking outside
document.addEventListener('click', (e) => {
  const profileDropdown = document.getElementById('profileDropdown');
  const profileMenu = document.getElementById('profileMenu');
  
  if (profileDropdown && profileMenu && !profileDropdown.contains(e.target)) {
    profileMenu.classList.add('hidden');
  }
});

// Handle logout
async function handleLogout() {
  try {
    const response = await fetch(`${API_URL}/auth/logout`, {
      method: 'POST',
      credentials: 'include'
    });
    const data = await response.json();
    
    if (data.success) {
      // Clear localStorage
      localStorage.removeItem('user');
      sessionStorage.removeItem('welcomeShown');
      
      // Reload page to reset UI
      window.location.reload();
    }
  } catch (error) {
    console.error('Logout error:', error);
    alert('Error logging out. Please try again.');
  }
}

// Initialize authentication on page load
document.addEventListener('DOMContentLoaded', () => {
  checkAuthStatus();
});


// Check if food is available now
function isFoodAvailableNow(timeSlot) {
  const currentSlot = getCurrentTimeSlot();
  return timeSlot === currentSlot;
}

// Display food items with Swiggy-style cards
function displayFoodItems() {
  const container = document.getElementById('foodItemsContainer');
  if (!container) return;
  
  // Filter items
  let filteredItems = allFoodItems;
  
  // Filter by category
  if (currentCategory !== 'all') {
    filteredItems = filteredItems.filter(item => item.time_slot === currentCategory);
  }
  
  // Filter by type
  if (currentType) {
    filteredItems = filteredItems.filter(item => item.type === currentType);
  }
  
  // Filter by search
  if (currentSearch) {
    const searchLower = currentSearch.toLowerCase();
    filteredItems = filteredItems.filter(item => 
      item.name.toLowerCase().includes(searchLower) ||
      (item.description && item.description.toLowerCase().includes(searchLower))
    );
  }
  
  // Show empty state if no items
  if (filteredItems.length === 0) {
    container.innerHTML = '';
    showEmptyState(true);
    return;
  }
  
  showEmptyState(false);
  
  // Render food cards - ALWAYS SHOW ALL FOODS
  container.innerHTML = filteredItems.map(food => {
    // Check availability: adminStatus AND time-based
    const isTimeAvailable = isFoodAvailableNow(food.time_slot);
    const isAdminAvailable = food.is_available === true || food.is_available === 1;
    const isAvailable = isAdminAvailable && isTimeAvailable;
    
    const cartItem = cart.find(item => item.foodId === food.id);
    const quantity = cartItem ? cartItem.quantity : 0;
    
    return `
      <div class="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all ${!isAvailable ? 'opacity-60' : ''}">
        <!-- Food Image -->
        <div class="relative h-48 sm:h-56 overflow-hidden">
          ${food.image_url ? `
            <img src="${food.image_url}" alt="${food.name}" class="w-full h-full object-cover ${!isAvailable ? 'grayscale' : ''}">
          ` : `
            <div class="w-full h-full bg-gray-200 flex items-center justify-center">
              <span class="material-symbols-outlined text-6xl text-gray-400">restaurant</span>
            </div>
          `}
          
          <!-- Veg/Non-Veg Badge -->
          <div class="absolute top-3 left-3">
            ${food.type === 'veg' ? `
              <div class="bg-white rounded px-2 py-1 flex items-center gap-1 shadow-md">
                <div class="w-3 h-3 border-2 border-green-600 flex items-center justify-center">
                  <div class="w-1.5 h-1.5 rounded-full bg-green-600"></div>
                </div>
                <span class="text-xs font-bold text-green-600">VEG</span>
              </div>
            ` : food.type === 'non-veg' ? `
              <div class="bg-white rounded px-2 py-1 flex items-center gap-1 shadow-md">
                <div class="w-3 h-3 border-2 border-red-600 flex items-center justify-center">
                  <div class="w-1.5 h-1.5 rounded-full bg-red-600"></div>
                </div>
                <span class="text-xs font-bold text-red-600">NON-VEG</span>
              </div>
            ` : `
              <div class="bg-white rounded px-2 py-1 flex items-center gap-1 shadow-md">
                <span class="text-xs font-bold text-gray-600">BEVERAGE</span>
              </div>
            `}
          </div>
          
          <!-- Not Available Overlay - NEVER HIDE CARD -->
          ${!isAvailable ? `
            <div class="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
              <div class="bg-white px-4 py-2 rounded-lg shadow-lg">
                <p class="text-sm font-bold text-gray-900">
                  ${!isAdminAvailable ? 'Temporarily unavailable' : 'Not available now'}
                </p>
              </div>
            </div>
          ` : ''}
        </div>
        
        <!-- Food Details -->
        <div class="p-4">
          <h3 class="font-bold text-lg text-gray-900 mb-1 truncate">${food.name}</h3>
          
          ${food.description ? `
            <p class="text-sm text-gray-600 mb-2 line-clamp-2">${food.description}</p>
          ` : ''}
          
          <!-- Rating & Price -->
          <div class="flex items-center justify-between mb-3">
            <div class="flex items-center gap-1">
              <span class="material-symbols-outlined text-yellow-500 text-sm">star</span>
              <span class="text-sm font-bold text-gray-900">4.5</span>
            </div>
            <p class="text-xl font-black text-primary">₹${food.price}</p>
          </div>
          
          <!-- Add to Cart / Quantity Selector -->
          ${!isAvailable ? `
            <button disabled class="w-full py-3 bg-gray-300 text-gray-500 rounded-lg font-bold cursor-not-allowed">
              Not Available
            </button>
          ` : quantity > 0 ? `
            <div class="flex items-center justify-center gap-4 bg-primary text-white rounded-lg py-3">
              <button onclick="updateFoodQuantity(${food.id}, -1)" class="hover:bg-white hover:text-primary rounded-full p-1 transition-colors">
                <span class="material-symbols-outlined">remove</span>
              </button>
              <span class="font-bold text-lg min-w-[30px] text-center">${quantity}</span>
              <button onclick="updateFoodQuantity(${food.id}, 1)" class="hover:bg-white hover:text-primary rounded-full p-1 transition-colors">
                <span class="material-symbols-outlined">add</span>
              </button>
            </div>
          ` : `
            <button onclick="addToCart(${food.id}, '${food.name.replace(/'/g, "\\'")}', ${food.price}, '${food.image_url || ''}', '${food.type}')" 
              class="w-full py-3 bg-primary hover:bg-primary/90 text-white rounded-lg font-bold transition-all">
              Add to Cart
            </button>
          `}
        </div>
      </div>
    `;
  }).join('');
}

// Update food quantity from menu page
function updateFoodQuantity(foodId, change) {
  const cartItem = cart.find(item => item.foodId === foodId);
  
  if (cartItem) {
    cartItem.quantity += change;
    
    if (cartItem.quantity <= 0) {
      const index = cart.findIndex(item => item.foodId === foodId);
      cart.splice(index, 1);
    }
    
    saveCart();
    updateCartUI();
    displayFoodItems(); // Refresh to update buttons
  }
}

// Filter by category
function filterByCategory(category) {
  currentCategory = category;
  updateCategoryButtons();
  displayFoodItems();
}

// Update category buttons
function updateCategoryButtons() {
  document.querySelectorAll('.category-btn').forEach(btn => {
    const btnCategory = btn.getAttribute('data-category');
    if (btnCategory === currentCategory) {
      btn.classList.add('bg-primary', 'text-white');
      btn.classList.remove('bg-gray-100', 'text-gray-700');
    } else {
      btn.classList.remove('bg-primary', 'text-white');
      btn.classList.add('bg-gray-100', 'text-gray-700');
    }
  });
}

// Apply coupon
function applyCoupon(code) {
  const coupon = COUPONS.find(c => c.code === code);
  
  if (!coupon) {
    showToast('Invalid coupon code');
    return false;
  }
  
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  if (subtotal < coupon.minOrder) {
    showToast(`Minimum order of ₹${coupon.minOrder} required`);
    return false;
  }
  
  appliedCoupon = coupon;
  updateCartSummary();
  showToast(`Coupon ${code} applied successfully!`);
  return true;
}

// Remove coupon
function removeCoupon() {
  appliedCoupon = null;
  updateCartSummary();
  
  const display = document.getElementById('appliedCouponDisplay');
  if (display) {
    display.classList.add('hidden');
  }
  
  showToast('Coupon removed');
}

// Calculate discount
function calculateDiscount(subtotal) {
  if (!appliedCoupon) return 0;
  
  if (appliedCoupon.type === 'flat') {
    return appliedCoupon.value;
  }
  
  if (appliedCoupon.type === 'percentage') {
    const discount = (subtotal * appliedCoupon.value) / 100;
    return Math.min(discount, appliedCoupon.maxDiscount || discount);
  }
  
  if (appliedCoupon.type === 'delivery') {
    return 0; // Free delivery handled separately
  }
  
  return 0;
}

// Update cart summary
function updateCartSummary() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discount = calculateDiscount(subtotal);
  const deliveryFee = (appliedCoupon && appliedCoupon.type === 'delivery') ? 0 : (subtotal >= 199 ? 0 : 40);
  const total = subtotal - discount + deliveryFee;
  
  // Update UI elements if they exist
  const subtotalEl = document.getElementById('cartSubtotal');
  const discountEl = document.getElementById('cartDiscount');
  const deliveryEl = document.getElementById('cartDelivery');
  const totalEl = document.getElementById('cartTotal');
  
  if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toFixed(0)}`;
  if (discountEl) discountEl.textContent = discount > 0 ? `-₹${discount.toFixed(0)}` : '₹0';
  if (deliveryEl) deliveryEl.textContent = deliveryFee > 0 ? `₹${deliveryFee}` : 'FREE';
  if (totalEl) totalEl.textContent = `₹${total.toFixed(0)}`;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  loadFoodItems();
  checkAuthStatus();
});


// Apply coupon from input
function applyCouponFromInput() {
  const input = document.getElementById('couponInput');
  if (!input) return;
  
  const code = input.value.trim().toUpperCase();
  if (!code) {
    showToast('Please enter a coupon code');
    return;
  }
  
  if (applyCoupon(code)) {
    input.value = '';
    const display = document.getElementById('appliedCouponDisplay');
    const text = document.getElementById('appliedCouponText');
    if (display && text) {
      text.textContent = `${code} applied`;
      display.classList.remove('hidden');
    }
  }
}
