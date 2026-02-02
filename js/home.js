// Shared cart and API_URL now in cart-shared.js

// Premium curated food selection with proper image paths and categories
const premiumFoods = {
  signature: [
    { 
      id: 1,
      name: 'Ghee Dosa', 
      description: 'Crispy golden dosa generously topped with pure ghee',
      type: 'veg',
      category: 'breakfast',
      rating: 4.8,
      price: 80, 
      image: 'images/food/ghee-dosa.jpg'
    },
    { 
      id: 2,
      name: 'Chicken 65', 
      description: 'Spicy, crispy fried chicken with curry leaves and chilies',
      type: 'non-veg',
      category: 'dinner',
      rating: 4.9,
      price: 150, 
      image: 'images/food/chicken-65.jpg'
    },
    { 
      id: 3,
      name: 'Bun Parotta', 
      description: 'Madurai\'s special soft bun-style parotta with kurma',
      type: 'veg',
      category: 'dinner',
      rating: 4.7,
      price: 80, 
      image: 'images/food/bun-parotta.jpg'
    },
    { 
      id: 4,
      name: 'Mutton Gravy', 
      description: 'Tender mutton pieces in aromatic, slow-cooked gravy',
      type: 'non-veg',
      category: 'lunch',
      rating: 4.9,
      price: 220, 
      image: 'images/food/mutton-gravy.jpg'
    },
    { 
      id: 5,
      name: 'Filter Coffee', 
      description: 'Traditional South Indian filter coffee, strong and aromatic',
      type: 'beverage',
      category: 'beverage',
      rating: 4.8,
      price: 30, 
      image: 'images/food/filter-coffee.jpg'
    },
    { 
      id: 6,
      name: 'Kothu Parotta', 
      description: 'Chopped parotta stir-fried with eggs, vegetables and spices',
      type: 'non-veg',
      category: 'dinner',
      rating: 4.7,
      price: 90, 
      image: 'images/food/kothu-parotta.jpg'
    },
    { 
      id: 7,
      name: 'Medu Vada', 
      description: 'Crispy, golden-fried lentil donuts served with sambar',
      type: 'veg',
      category: 'breakfast',
      rating: 4.6,
      price: 50, 
      image: 'images/food/medu-vada.jpg'
    },
    { 
      id: 8,
      name: 'Chicken Gravy', 
      description: 'Rich, spicy chicken curry with authentic Madurai spices',
      type: 'non-veg',
      category: 'lunch',
      rating: 4.8,
      price: 160, 
      image: 'images/food/chicken-gravy.jpg'
    }
  ],
  breakfast: [
    { 
      id: 9,
      name: 'Idli with Sambar', 
      description: 'Soft, fluffy steamed rice cakes served with spicy sambar',
      type: 'veg',
      category: 'breakfast',
      rating: 4.7,
      price: 40, 
      image: 'images/food/plain-dosa.jpg'
    },
    { 
      id: 1,
      name: 'Ghee Dosa', 
      description: 'Crispy golden dosa generously topped with pure ghee',
      type: 'veg',
      category: 'breakfast',
      rating: 4.8,
      price: 80, 
      image: 'images/food/ghee-dosa.jpg'
    },
    { 
      id: 10,
      name: 'Ven Pongal', 
      description: 'Comforting rice and lentil dish with pepper and ghee',
      type: 'veg',
      category: 'breakfast',
      rating: 4.6,
      price: 60, 
      image: 'images/food/ven-pongal.jpg'
    },
    { 
      id: 7,
      name: 'Medu Vada', 
      description: 'Crispy, golden-fried lentil donuts served with sambar',
      type: 'veg',
      category: 'breakfast',
      rating: 4.6,
      price: 50, 
      image: 'images/food/medu-vada.jpg'
    }
  ],
  lunch: [
    { 
      id: 11,
      name: 'Sambar Sadham', 
      description: 'Aromatic rice mixed with flavorful sambar and vegetables',
      type: 'veg',
      category: 'lunch',
      rating: 4.5,
      price: 120, 
      image: 'images/food/sambar-sadham.jpg'
    },
    { 
      id: 8,
      name: 'Chicken Gravy', 
      description: 'Rich, spicy chicken curry with authentic Madurai spices',
      type: 'non-veg',
      category: 'lunch',
      rating: 4.8,
      price: 160, 
      image: 'images/food/chicken-gravy.jpg'
    },
    { 
      id: 4,
      name: 'Mutton Gravy', 
      description: 'Tender mutton pieces in aromatic, slow-cooked gravy',
      type: 'non-veg',
      category: 'lunch',
      rating: 4.9,
      price: 220, 
      image: 'images/food/mutton-gravy.jpg'
    },
    { 
      id: 12,
      name: 'Rasam Sadham', 
      description: 'Tangy, spicy rasam mixed with steamed rice',
      type: 'veg',
      category: 'lunch',
      rating: 4.4,
      price: 100, 
      image: 'images/food/rasam-sadham.jpg'
    }
  ],
  evening: [
    { 
      id: 13,
      name: 'Bajji Combo', 
      description: 'Assorted crispy fritters - banana, chilli, and onion',
      type: 'veg',
      category: 'evening',
      rating: 4.5,
      price: 45, 
      image: 'images/food/bajji.jpg'
    },
    { 
      id: 5,
      name: 'Filter Coffee', 
      description: 'Traditional South Indian filter coffee, strong and aromatic',
      type: 'beverage',
      category: 'beverage',
      rating: 4.8,
      price: 30, 
      image: 'images/food/filter-coffee.jpg'
    },
    { 
      id: 14,
      name: 'Bonda', 
      description: 'Golden-fried potato dumplings with spicy chutney',
      type: 'veg',
      category: 'evening',
      rating: 4.4,
      price: 40, 
      image: 'images/food/bonda.jpg'
    },
    { 
      id: 15,
      name: 'Samosa', 
      description: 'Crunchy pastry filled with spiced potato and peas',
      type: 'veg',
      category: 'evening',
      rating: 4.3,
      price: 35, 
      image: 'images/food/samosa.jpg'
    }
  ],
  dinner: [
    { 
      id: 16,
      name: 'Parotta with Salna', 
      description: 'Flaky, layered flatbread served with spicy vegetable curry',
      type: 'veg',
      category: 'dinner',
      rating: 4.6,
      price: 70, 
      image: 'images/food/parotta.jpg'
    },
    { 
      id: 2,
      name: 'Chicken 65', 
      description: 'Spicy, crispy fried chicken with curry leaves and chilies',
      type: 'non-veg',
      category: 'dinner',
      rating: 4.9,
      price: 150, 
      image: 'images/food/chicken-65.jpg'
    },
    { 
      id: 6,
      name: 'Kothu Parotta', 
      description: 'Chopped parotta stir-fried with eggs, vegetables and spices',
      type: 'non-veg',
      category: 'dinner',
      rating: 4.7,
      price: 90, 
      image: 'images/food/kothu-parotta.jpg'
    },
    { 
      id: 3,
      name: 'Bun Parotta', 
      description: 'Madurai\'s special soft bun-style parotta with kurma',
      type: 'veg',
      category: 'dinner',
      rating: 4.7,
      price: 80, 
      image: 'images/food/bun-parotta.jpg'
    }
  ]
};

// Time slot definitions based on category
const TIME_SLOTS = {
  breakfast: { start: 6, startMin: 0, end: 11, endMin: 30 },      // 6:00 AM - 11:30 AM
  lunch: { start: 12, startMin: 0, end: 15, endMin: 30 },         // 12:00 PM - 3:30 PM
  evening: { start: 16, startMin: 0, end: 19, endMin: 0 },        // 4:00 PM - 7:00 PM
  dinner: { start: 19, startMin: 0, end: 23, endMin: 0 },         // 7:00 PM - 11:00 PM
  beverage: { start: 0, startMin: 0, end: 23, endMin: 59 }        // Always available
};

// Check if food item is available now based on category
function isAvailableNow(category) {
  // Beverage is always available
  if (category === 'beverage') return true;
  
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  const currentTime = currentHour * 60 + currentMinute; // Convert to minutes since midnight
  
  // Get time slot for category
  const slot = TIME_SLOTS[category];
  if (!slot) return false;
  
  const startTime = slot.start * 60 + slot.startMin;
  const endTime = slot.end * 60 + slot.endMin;
  
  return currentTime >= startTime && currentTime <= endTime;
}

// Get cart item quantity
function getCartQuantity(foodId) {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const item = cart.find(i => i.foodId === foodId);
  return item ? item.quantity : 0;
}

// Get current time slot
function getCurrentTimeSlot() {
  const now = new Date();
  const hour = now.getHours();
  const minute = now.getMinutes();
  const currentTime = hour * 60 + minute;
  
  // Breakfast: 6:00 AM - 11:30 AM
  if (currentTime >= 360 && currentTime <= 690) return 'breakfast';
  
  // Lunch: 12:00 PM - 3:30 PM
  if (currentTime >= 720 && currentTime <= 930) return 'lunch';
  
  // Evening: 4:00 PM - 7:00 PM
  if (currentTime >= 960 && currentTime <= 1140) return 'evening';
  
  // Dinner: 7:00 PM - 11:00 PM
  if (currentTime >= 1140 && currentTime <= 1380) return 'dinner';
  
  // Outside serving hours
  return null;
}

// Get time slot display name
function getTimeSlotDisplayName() {
  return 'Foodie Delight Signature Specials';
}

// Get time slot badge text
function getTimeSlotBadgeText() {
  return 'Our Best Dishes';
}

// Update section title (signature specials - static)
function updateFeaturedSectionTitle() {
  const titleEl = document.querySelector('.featured-section-title');
  if (titleEl) {
    titleEl.textContent = 'Foodie Delight Signature Specials';
  }
  
  const badgeEl = document.querySelector('.featured-time-badge');
  if (badgeEl) {
    badgeEl.textContent = 'Our Best Dishes';
  }
}

// Load signature specials (8 best dishes) - ALWAYS SHOW ALL FOODS
function loadSignatureSpecials() {
  const foods = premiumFoods.signature;
  const grid = document.getElementById('signatureSpecialsGrid');
  
  if (!grid) return;
  
  grid.innerHTML = foods.map((food) => {
    // Check availability: time-based (no admin status in hardcoded data)
    const isTimeAvailable = isAvailableNow(food.category);
    const isAvailable = isTimeAvailable; // For hardcoded data, only check time
    
    const quantity = getCartQuantity(food.id);
    
    return `
    <div class="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 ${!isAvailable ? 'opacity-60' : ''}">
      <div class="relative ${!isAvailable ? '' : ''}">
        <img src="${food.image}" alt="${food.name}" class="w-full h-48 object-cover ${!isAvailable ? 'grayscale' : ''}" loading="lazy" />
        ${!isAvailable ? '<div class="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center"><span class="bg-white px-3 py-1 rounded-full text-xs font-bold text-gray-700">Not available now</span></div>' : ''}
        <div class="absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-bold ${
          food.type === 'veg' ? 'bg-green-100 text-green-700 border border-green-300' : 
          food.type === 'non-veg' ? 'bg-red-100 text-red-700 border border-red-300' : 
          'bg-yellow-100 text-yellow-700 border border-yellow-300'
        }">
          ${food.type === 'veg' ? '🟢 Veg' : food.type === 'non-veg' ? '🔴 Non-Veg' : '☕ Beverage'}
        </div>
      </div>
      <div class="p-4">
        <div class="flex items-start justify-between mb-2">
          <h3 class="font-bold text-lg text-gray-900 line-clamp-1">${food.name}</h3>
          <div class="flex items-center gap-1 ml-2 flex-shrink-0">
            <span class="material-symbols-outlined text-sm text-yellow-500 fill-1">star</span>
            <span class="text-sm font-bold text-gray-700">${food.rating}</span>
          </div>
        </div>
        <p class="text-gray-600 text-sm mb-3 line-clamp-2">${food.description}</p>
        <div class="flex items-center justify-between">
          <span class="text-xl font-bold text-primary">₹${food.price}</span>
          ${!isAvailable ? `
            <button disabled class="px-6 py-2 bg-gray-300 text-gray-500 rounded-lg font-semibold text-sm cursor-not-allowed">
              Unavailable
            </button>
          ` : quantity > 0 ? `
            <div class="flex items-center gap-2 bg-primary text-white rounded-lg overflow-hidden">
              <button onclick="updateCartQuantity(${food.id}, -1)" class="px-3 py-2 hover:bg-primary/90 transition-colors">
                <span class="material-symbols-outlined text-lg">remove</span>
              </button>
              <span class="font-bold px-2">${quantity}</span>
              <button onclick="updateCartQuantity(${food.id}, 1)" class="px-3 py-2 hover:bg-primary/90 transition-colors">
                <span class="material-symbols-outlined text-lg">add</span>
              </button>
            </div>
          ` : `
            <button onclick="addToCartFromHome(${food.id}, '${food.name.replace(/'/g, "\\'")}', ${food.price}, '${food.image}', '${food.type}')" 
              class="px-6 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg font-semibold text-sm transition-all">
              Add
            </button>
          `}
        </div>
      </div>
    </div>
  `;
  }).join('');
}

// Update hero time message
function updateHeroTimeMessage() {
  const timeSlot = getCurrentTimeSlot();
  const messages = {
    breakfast: 'Serving Breakfast until 11:30 AM',
    lunch: 'Serving Lunch until 3:30 PM',
    evening: 'Serving Evening Snacks until 7:00 PM',
    dinner: 'Serving Dinner until 11:00 PM'
  };
  
  const heroMessageEl = document.getElementById('heroTimeMessage');
  if (heroMessageEl) {
    heroMessageEl.textContent = timeSlot ? messages[timeSlot] : 'Kitchen Closed - Opens at 6:00 AM';
  }
  
  // Update top bar time message
  const topBarMessages = {
    breakfast: 'Open Now - Serving Breakfast',
    lunch: 'Open Now - Serving Lunch',
    evening: 'Open Now - Serving Evening Snacks',
    dinner: 'Open Now - Serving Dinner'
  };
  
  const topBarEl = document.getElementById('topBarTime');
  if (topBarEl) {
    topBarEl.textContent = timeSlot ? topBarMessages[timeSlot] : 'Kitchen Closed';
  }
}

// Load popular items (time-based)
function loadPopularItems() {
  const timeSlot = getCurrentTimeSlot();
  const hour = new Date().getHours();
  
  // Check if kitchen is closed (after 11 PM or before 6 AM)
  if (hour >= 23 || hour < 6) {
    const grid = document.getElementById('popularItemsGrid');
    if (grid) {
      grid.innerHTML = `
        <div class="col-span-full text-center py-16 bg-gray-50 rounded-xl">
          <span class="material-symbols-outlined text-7xl text-gray-300 mb-4 block">schedule</span>
          <h3 class="text-2xl font-bold text-gray-700 mb-2">Kitchen Closed</h3>
          <p class="text-gray-500 text-lg">We're currently closed. Visit us tomorrow from 6:00 AM!</p>
        </div>
      `;
    }
    return;
  }
  
  const foods = premiumFoods[timeSlot];
  const grid = document.getElementById('popularItemsGrid');
  
  if (!grid) return;
  
  // Update section title and subtitle
  updatePopularSectionTitle();
  
  // Render popular items with same card design
  grid.innerHTML = foods.map((food) => {
    const available = isAvailableNow(food.category);
    const quantity = getCartQuantity(food.id);
    
    return `
    <div class="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 ${!available ? 'opacity-60' : ''}">
      <div class="relative ${!available ? 'pointer-events-none' : ''}">
        <img src="${food.image}" alt="${food.name}" class="w-full h-48 object-cover ${!available ? 'grayscale' : ''}" loading="lazy" />
        ${!available ? '<div class="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center"><span class="bg-white px-3 py-1 rounded-full text-xs font-bold text-gray-700">Not available now</span></div>' : ''}
        <div class="absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-bold ${
          food.type === 'veg' ? 'bg-green-100 text-green-700 border border-green-300' : 
          food.type === 'non-veg' ? 'bg-red-100 text-red-700 border border-red-300' : 
          'bg-yellow-100 text-yellow-700 border border-yellow-300'
        }">
          ${food.type === 'veg' ? '🟢 Veg' : food.type === 'non-veg' ? '🔴 Non-Veg' : '☕ Beverage'}
        </div>
      </div>
      <div class="p-4">
        <div class="flex items-start justify-between mb-2">
          <h3 class="font-bold text-lg text-gray-900 line-clamp-1">${food.name}</h3>
          <div class="flex items-center gap-1 ml-2 flex-shrink-0">
            <span class="material-symbols-outlined text-sm text-yellow-500 fill-1">star</span>
            <span class="text-sm font-bold text-gray-700">${food.rating}</span>
          </div>
        </div>
        <p class="text-gray-600 text-sm mb-3 line-clamp-2">${food.description}</p>
        <div class="flex items-center justify-between">
          <span class="text-xl font-bold text-primary">₹${food.price}</span>
          ${available ? (quantity > 0 ? `
            <div class="flex items-center gap-2 bg-primary text-white rounded-lg overflow-hidden">
              <button onclick="updateCartQuantity(${food.id}, -1)" class="px-3 py-2 hover:bg-primary/90 transition-colors">
                <span class="material-symbols-outlined text-lg">remove</span>
              </button>
              <span class="font-bold px-2">${quantity}</span>
              <button onclick="updateCartQuantity(${food.id}, 1)" class="px-3 py-2 hover:bg-primary/90 transition-colors">
                <span class="material-symbols-outlined text-lg">add</span>
              </button>
            </div>
          ` : `
            <button onclick="addToCartFromHome(${food.id}, '${food.name.replace(/'/g, "\\'")}', ${food.price}, '${food.image}', '${food.type}')" 
              class="px-6 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg font-semibold text-sm transition-all">
              Add
            </button>
          `) : `
            <button disabled class="px-6 py-2 bg-gray-300 text-gray-500 rounded-lg font-semibold text-sm cursor-not-allowed">
              Unavailable
            </button>
          `}
        </div>
      </div>
    </div>
  `;
  }).join('');
}

// Update popular section title based on time
function updatePopularSectionTitle() {
  const timeSlot = getCurrentTimeSlot();
  const hour = new Date().getHours();
  
  const titleEl = document.querySelector('.popular-section-title');
  const subtitleEl = document.querySelector('.popular-section-subtitle');
  const badgeEl = document.querySelector('.popular-time-badge');
  
  // Check if kitchen is closed (after 11 PM or before 6 AM)
  if (hour >= 23 || hour < 6) {
    if (titleEl) titleEl.textContent = 'Kitchen Closed';
    if (subtitleEl) subtitleEl.textContent = 'We open at 6:00 AM. See you tomorrow!';
    if (badgeEl) badgeEl.textContent = 'Closed Now';
    return;
  }
  
  const subtitles = {
    breakfast: 'Most ordered breakfast items right now',
    lunch: 'Most ordered lunch items right now',
    evening: 'Most ordered snacks right now',
    dinner: 'Most ordered dinner items right now'
  };
  
  const badges = {
    breakfast: 'Breakfast Time',
    lunch: 'Lunch Time',
    evening: 'Snack Time',
    dinner: 'Dinner Time'
  };
  
  if (titleEl) titleEl.textContent = 'Popular Right Now';
  if (subtitleEl) subtitleEl.textContent = subtitles[timeSlot];
  if (badgeEl) badgeEl.textContent = badges[timeSlot];
}

// Add to cart from home page (uses shared cart logic)
function addToCartFromHome(foodId, foodName, price, imageUrl, type) {
  addToCart(foodId, foodName, price, imageUrl, type);
  // Reload sections to show quantity stepper
  loadSignatureSpecials();
  loadPopularItems();
}

// Update cart quantity (for stepper) - uses shared logic
function updateCartQuantity(foodId, change) {
  updateFoodQuantity(foodId, change);
  // Reload sections to update display
  loadSignatureSpecials();
  loadPopularItems();
}

// Update cart badge (uses shared cart logic)
function updateCartBadge() {
  updateCartUI();
}

// Show toast notification - removed duplicate, using shared version from cart-shared.js

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  updateHeroTimeMessage();
  updateFeaturedSectionTitle();
  loadSignatureSpecials(); // Load 8 signature dishes
  loadPopularItems(); // Load time-based popular items
  
  // Update cart badge from localStorage
  updateCartBadge();
  
  // Update time message and food cards every minute
  setInterval(() => {
    updateHeroTimeMessage();
    loadSignatureSpecials(); // Re-check signature specials availability
    loadPopularItems(); // Re-check popular items availability
  }, 60000); // Updates every 60 seconds
  
  // Log current time slot for debugging
  console.log('Current time slot:', getCurrentTimeSlot());
  console.log('Current time:', new Date().toLocaleTimeString());
});

// Handle hero search
function handleHeroSearch() {
  const searchInput = document.getElementById('heroSearch');
  const searchQuery = searchInput ? searchInput.value.trim() : '';
  
  if (searchQuery) {
    window.location.href = `menu.html?search=${encodeURIComponent(searchQuery)}`;
  } else {
    window.location.href = 'menu.html';
  }
}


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
      showWelcomeMessage(data.user.name);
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

// Show welcome message (only once per session)
function showWelcomeMessage(userName) {
  // Check if welcome message was already shown in this session
  if (sessionStorage.getItem('welcomeShown')) {
    return;
  }
  
  // Mark as shown
  sessionStorage.setItem('welcomeShown', 'true');
  
  // Create welcome message
  const welcomeDiv = document.createElement('div');
  welcomeDiv.id = 'welcomeMessage';
  welcomeDiv.className = 'fixed top-24 right-8 bg-white shadow-2xl rounded-xl px-6 py-4 z-50 border-l-4 border-primary animate-fade-in';
  welcomeDiv.innerHTML = `
    <div class="flex items-center gap-3">
      <span class="text-2xl">🍽️</span>
      <div>
        <p class="font-bold text-gray-900">Welcome back, ${userName}!</p>
        <p class="text-sm text-gray-600">Ready for authentic Madurai flavors?</p>
      </div>
    </div>
  `;
  
  document.body.appendChild(welcomeDiv);
  
  // Auto-hide after 3 seconds
  setTimeout(() => {
    welcomeDiv.style.opacity = '0';
    welcomeDiv.style.transform = 'translateX(400px)';
    welcomeDiv.style.transition = 'all 0.5s ease-out';
    
    setTimeout(() => {
      welcomeDiv.remove();
    }, 500);
  }, 3000);
}

// Initialize authentication on page load
document.addEventListener('DOMContentLoaded', () => {
  checkAuthStatus();
});


// Scroll to hero search and focus input
function scrollToHeroSearch() {
  const heroSearch = document.getElementById('heroSearch');
  if (heroSearch) {
    // Smooth scroll to hero section
    heroSearch.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Focus the input after scroll completes
    setTimeout(() => {
      heroSearch.focus();
    }, 500);
  }
}
