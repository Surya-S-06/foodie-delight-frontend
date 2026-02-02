// Safeguard: Check if API_BASE_URL is loaded from config.js
if (typeof API_BASE_URL === 'undefined') {
  console.error('ERROR: API_BASE_URL is not defined. Make sure config.js is loaded before admin.js');
}

// Define API_URL for admin endpoints
const API_URL = `${API_BASE_URL}/api`;

let currentFoodId = null;
let autoRefreshInterval = null; // Store interval ID for cleanup

// Login
document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const errorDiv = document.getElementById('loginError');

  try {
    console.log('Attempting login with:', { username, password });
    
    const response = await fetch(`${API_URL}/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ username, password })
    });

    console.log('Response status:', response.status);
    const data = await response.json();
    console.log('Response data:', data);
    
    if (data.success) {
      document.getElementById('loginSection').classList.add('hidden');
      document.getElementById('dashboardSection').classList.remove('hidden');
      loadFoodItems();
      loadOrders();
      loadUsers();
      loadRevenue();
      loadRestaurantStatus();
      
      // Start auto-refresh for orders (default section)
      autoRefreshInterval = setInterval(loadOrders, 10000);
      console.log('✅ Admin dashboard loaded with auto-refresh enabled');
    } else {
      errorDiv.textContent = data.message || 'Invalid credentials';
      errorDiv.classList.remove('hidden');
    }
  } catch (error) {
    console.error('Login error:', error);
    errorDiv.textContent = 'Login failed: ' + error.message;
    errorDiv.classList.remove('hidden');
  }
});

// Section switching
function showSection(section) {
  document.querySelectorAll('.section-content').forEach(el => el.classList.add('hidden'));
  document.querySelectorAll('.sidebar-link').forEach(el => el.classList.remove('active'));
  
  document.getElementById(`${section}Section`).classList.remove('hidden');
  document.getElementById(`nav${section.charAt(0).toUpperCase() + section.slice(1)}`).classList.add('active');
  
  const titles = {
    food: 'Food Management',
    orders: 'Orders',
    users: 'Users',
    revenue: 'Revenue',
    restaurant: 'Restaurant Status'
  };
  document.getElementById('pageTitle').textContent = titles[section];
  
  // Clear existing auto-refresh interval
  if (autoRefreshInterval) {
    clearInterval(autoRefreshInterval);
    autoRefreshInterval = null;
  }
  
  // Load data when switching to sections
  if (section === 'users') {
    loadUsers();
    // Auto-refresh users every 30 seconds
    autoRefreshInterval = setInterval(loadUsers, 30000);
    console.log('✅ Users auto-refresh enabled (every 30 seconds)');
  }
  
  if (section === 'revenue') {
    loadRevenue();
    // Auto-refresh revenue every 10 seconds
    autoRefreshInterval = setInterval(loadRevenue, 10000);
    console.log('✅ Revenue auto-refresh enabled (every 10 seconds)');
  }
  
  if (section === 'orders') {
    loadOrders();
    // Auto-refresh orders every 10 seconds
    autoRefreshInterval = setInterval(loadOrders, 10000);
    console.log('✅ Orders auto-refresh enabled (every 10 seconds)');
  }
  
  if (section === 'food') {
    loadFoodItems();
  }
}

// Load food items
async function loadFoodItems() {
  try {
    const response = await fetch(`${API_URL}/food/all`, { credentials: 'include' });
    const foods = await response.json();
    displayFoodTable(foods);
  } catch (error) {
    console.error('Failed to load food items', error);
  }
}

// Display food table
function displayFoodTable(foods) {
  const table = document.getElementById('foodTable');
  if (foods.length === 0) {
    table.innerHTML = '<p class="text-gray-500 text-center py-8">No food items yet. Add your first item!</p>';
    return;
  }
  
  table.innerHTML = `
    <table class="w-full">
      <thead>
        <tr class="border-b border-gray-200">
          <th class="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
          <th class="text-left py-3 px-4 font-semibold text-gray-700">Category</th>
          <th class="text-left py-3 px-4 font-semibold text-gray-700">Type</th>
          <th class="text-left py-3 px-4 font-semibold text-gray-700">Price</th>
          <th class="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
          <th class="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
        </tr>
      </thead>
      <tbody>
        ${foods.map(food => `
          <tr class="border-b border-gray-100 hover:bg-gray-50 transition-colors ${!food.is_available ? 'opacity-50 bg-gray-50' : ''}">
            <td class="py-4 px-4 font-semibold ${food.is_available ? 'text-gray-900' : 'text-gray-500'}">${food.name}</td>
            <td class="py-4 px-4 capitalize ${food.is_available ? 'text-gray-600' : 'text-gray-400'}">${food.time_slot || food.category || '-'}</td>
            <td class="py-4 px-4">
              <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                food.type === 'veg' ? 'bg-green-100 text-green-700' : 
                food.type === 'non-veg' ? 'bg-red-100 text-red-700' : 
                'bg-yellow-100 text-yellow-700'
              }">
                ${food.type}
              </span>
            </td>
            <td class="py-4 px-4 font-semibold ${food.is_available ? 'text-gray-900' : 'text-gray-500'}">₹${food.price}</td>
            <td class="py-4 px-4">
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" ${food.is_available ? 'checked' : ''} onchange="toggleFoodStatus(${food.id}, this.checked)" class="sr-only peer">
                <div class="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
              </label>
            </td>
            <td class="py-4 px-4 space-x-2">
              <button onclick="editFood(${food.id})" class="text-primary hover:text-primary/80 font-semibold transition-colors">
                Edit
              </button>
              <button onclick="deleteFood(${food.id}, '${food.name}')" class="text-red-600 hover:text-red-800 font-semibold transition-colors">
                Delete
              </button>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

// Open food modal
function openFoodModal(foodId = null) {
  currentFoodId = foodId;
  document.getElementById('modalTitle').textContent = foodId ? 'Edit Food Item' : 'Add Food Item';
  document.getElementById('foodModal').classList.remove('hidden');
  
  if (!foodId) {
    document.getElementById('foodForm').reset();
    document.getElementById('foodActive').checked = true;
  }
}

// Close food modal
function closeFoodModal() {
  document.getElementById('foodModal').classList.add('hidden');
  currentFoodId = null;
}

// Edit food
async function editFood(id) {
  try {
    const response = await fetch(`${API_URL}/food/${id}`, { credentials: 'include' });
    const food = await response.json();
    
    document.getElementById('foodId').value = food.id;
    document.getElementById('foodName').value = food.name;
    document.getElementById('foodCategory').value = food.time_slot || food.category || 'breakfast';
    document.getElementById('foodType').value = food.type;
    document.getElementById('foodPrice').value = food.price;
    document.getElementById('foodDescription').value = food.description || '';
    document.getElementById('foodImage').value = food.image_url || '';
    document.getElementById('foodActive').checked = food.is_available;
    
    openFoodModal(food.id);
  } catch (error) {
    console.error('Failed to load food item', error);
  }
}

// Save food
document.getElementById('foodForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const foodData = {
    id: document.getElementById('foodId').value || null,
    name: document.getElementById('foodName').value,
    category: document.getElementById('foodCategory').value,
    type: document.getElementById('foodType').value,
    price: parseFloat(document.getElementById('foodPrice').value),
    description: document.getElementById('foodDescription').value,
    image_url: document.getElementById('foodImage').value,
    is_available: document.getElementById('foodActive').checked
  };

  try {
    const response = await fetch(`${API_URL}/admin/food`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(foodData)
    });

    const data = await response.json();
    if (data.success) {
      closeFoodModal();
      loadFoodItems();
    }
  } catch (error) {
    console.error('Failed to save food item', error);
  }
});

// Toggle food status
async function toggleFoodStatus(id, isActive) {
  try {
    await fetch(`${API_URL}/admin/food/${id}/toggle`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ is_available: isActive })
    });
    loadFoodItems();
  } catch (error) {
    console.error('Failed to toggle food status', error);
  }
}

// Delete food item
async function deleteFood(id, name) {
  if (!confirm(`Are you sure you want to delete "${name}"? This action cannot be undone.`)) {
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/admin/food/${id}`, {
      method: 'DELETE',
      credentials: 'include'
    });
    
    const data = await response.json();
    if (data.success) {
      alert('Food item deleted successfully');
      loadFoodItems();
    } else {
      alert('Failed to delete food item: ' + data.message);
    }
  } catch (error) {
    console.error('Failed to delete food item', error);
    alert('Error deleting food item');
  }
}

// Load orders
async function loadOrders() {
  try {
    const response = await fetch(`${API_URL}/admin/orders`, { credentials: 'include' });
    const data = await response.json();
    displayOrdersTable(data.orders || []);
  } catch (error) {
    console.error('Failed to load orders', error);
  }
}

// Display orders table
function displayOrdersTable(orders) {
  const table = document.getElementById('ordersTable');
  if (orders.length === 0) {
    table.innerHTML = '<p class="text-gray-500 text-center py-8">No orders yet</p>';
    return;
  }
  
  table.innerHTML = `
    <table class="w-full">
      <thead>
        <tr class="border-b border-gray-200">
          <th class="text-left py-3 px-4 font-semibold text-gray-700">Order ID</th>
          <th class="text-left py-3 px-4 font-semibold text-gray-700">Customer</th>
          <th class="text-left py-3 px-4 font-semibold text-gray-700">Items</th>
          <th class="text-left py-3 px-4 font-semibold text-gray-700">Total</th>
          <th class="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
          <th class="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
        </tr>
      </thead>
      <tbody>
        ${orders.map(order => `
          <tr class="border-b border-gray-100 hover:bg-gray-50 transition-colors">
            <td class="py-4 px-4 font-semibold text-gray-900">#${order.id}</td>
            <td class="py-4 px-4 text-gray-600">${order.user_name || 'Guest'}</td>
            <td class="py-4 px-4 text-gray-600">${order.item_count || 0} items</td>
            <td class="py-4 px-4 font-bold text-gray-900">₹${order.total_amount}</td>
            <td class="py-4 px-4">
              <select onchange="updateOrderStatus(${order.id}, this.value)" class="px-3 py-2 border border-gray-300 rounded-lg text-sm font-semibold focus:ring-2 focus:ring-primary focus:border-transparent transition-all ${
                order.status === 'Order Confirmed' ? 'text-orange-600 bg-orange-50' :
                order.status === 'Preparing' ? 'text-blue-600 bg-blue-50' :
                order.status === 'Out for Delivery' ? 'text-purple-600 bg-purple-50' :
                order.status === 'Delivered' ? 'text-green-600 bg-green-50' :
                'text-red-600 bg-red-50'
              }">
                <option value="Order Confirmed" ${order.status === 'Order Confirmed' ? 'selected' : ''}>Order Confirmed</option>
                <option value="Preparing" ${order.status === 'Preparing' ? 'selected' : ''}>Preparing</option>
                <option value="Out for Delivery" ${order.status === 'Out for Delivery' ? 'selected' : ''}>Out for Delivery</option>
                <option value="Delivered" ${order.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                <option value="Cancelled" ${order.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
              </select>
            </td>
            <td class="py-4 px-4">
              <button onclick="viewOrderDetails(${order.id})" class="text-primary hover:text-primary/80 font-semibold transition-colors">
                View
              </button>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

// Update order status
async function updateOrderStatus(orderId, status) {
  try {
    await fetch(`${API_URL}/admin/orders/${orderId}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ status })
    });
    loadOrders();
  } catch (error) {
    console.error('Failed to update order status', error);
  }
}

// View order details
async function viewOrderDetails(orderId) {
  try {
    // Get order details
    const orderResponse = await fetch(`${API_URL}/admin/orders`, { credentials: 'include' });
    const orderData = await orderResponse.json();
    const order = orderData.orders.find(o => o.id === orderId);
    
    // Get order items
    const itemsResponse = await fetch(`${API_URL}/admin/orders/${orderId}`, { credentials: 'include' });
    const itemsData = await itemsResponse.json();
    
    if (!order || !itemsData.success) {
      alert('Failed to load order details');
      return;
    }
    
    const items = itemsData.items;
    const itemsList = items.map(item => 
      `${item.item_name} x${item.quantity} - ₹${item.price * item.quantity}`
    ).join('\n');
    
    const details = `
ORDER #${order.id}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Customer: ${order.user_name || 'Guest'}
Phone: ${order.user_phone || 'N/A'}

Items:
${itemsList}

Subtotal: ₹${order.total_amount}
Discount: ₹${order.discount_amount || 0}
Total: ₹${order.total_amount - (order.discount_amount || 0)}

Delivery Address:
${order.delivery_address || 'N/A'}

Payment Method: ${order.payment_method || 'Cash on Delivery'}
Payment Status: ${order.payment_status || 'Pending'}

Order Status: ${order.status}
Order Date: ${new Date(order.created_at).toLocaleString('en-IN')}

Notes: ${order.notes || 'None'}
    `.trim();
    
    alert(details);
  } catch (error) {
    console.error('Failed to load order details', error);
    alert('Error loading order details');
  }
}

// Load restaurant status
async function loadRestaurantStatus() {
  try {
    const response = await fetch(`${API_URL}/admin/restaurant-status`, { credentials: 'include' });
    const data = await response.json();
    document.getElementById('restaurantStatus').checked = data.is_open;
    document.getElementById('servingTime').value = data.current_serving_time || 'breakfast';
  } catch (error) {
    console.error('Failed to load restaurant status', error);
  }
}

// Toggle restaurant status
async function toggleRestaurantStatus() {
  const isOpen = document.getElementById('restaurantStatus').checked;
  try {
    await fetch(`${API_URL}/admin/restaurant-status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ is_open: isOpen })
    });
  } catch (error) {
    console.error('Failed to update restaurant status', error);
  }
}

// Update serving time
async function updateServingTime() {
  const servingTime = document.getElementById('servingTime').value;
  try {
    await fetch(`${API_URL}/admin/restaurant-status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ current_serving_time: servingTime })
    });
  } catch (error) {
    console.error('Failed to update serving time', error);
  }
}

// Logout
function logout() {
  // Clear auto-refresh interval
  if (autoRefreshInterval) {
    clearInterval(autoRefreshInterval);
    autoRefreshInterval = null;
    console.log('✅ Auto-refresh stopped');
  }
  
  fetch(`${API_URL}/admin/logout`, { method: 'POST', credentials: 'include' })
    .then(() => {
      document.getElementById('dashboardSection').classList.add('hidden');
      document.getElementById('loginSection').classList.remove('hidden');
      document.getElementById('loginForm').reset();
    });
}


// Load users
async function loadUsers() {
  try {
    const response = await fetch(`${API_URL}/admin/users`, { credentials: 'include' });
    const data = await response.json();
    
    if (data.success) {
      displayUsersStats(data.stats);
      displayUsersTable(data.users);
    } else {
      console.error('Failed to load users:', data.message);
      document.getElementById('usersTable').innerHTML = 
        '<p class="text-red-500 text-center py-4">Failed to load users data</p>';
    }
  } catch (error) {
    console.error('Failed to load users', error);
    document.getElementById('usersTable').innerHTML = 
      '<p class="text-red-500 text-center py-4">Error loading users. Please try again.</p>';
  }
}

// Display users stats
function displayUsersStats(stats) {
  document.getElementById('totalUsers').textContent = stats.total || 0;
  document.getElementById('newUsersMonth').textContent = stats.newThisMonth || 0;
  document.getElementById('activeToday').textContent = stats.activeToday || 0;
}

// Display users table
function displayUsersTable(users) {
  const table = document.getElementById('usersTable');
  if (!users || users.length === 0) {
    table.innerHTML = '<p class="text-gray-500 text-center py-8">No users found</p>';
    return;
  }
  
  table.innerHTML = `
    <table class="w-full">
      <thead>
        <tr class="border-b border-gray-200">
          <th class="text-left py-3 px-4 font-semibold text-gray-700">ID</th>
          <th class="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
          <th class="text-left py-3 px-4 font-semibold text-gray-700">Email</th>
          <th class="text-left py-3 px-4 font-semibold text-gray-700">Phone</th>
          <th class="text-left py-3 px-4 font-semibold text-gray-700">Password</th>
          <th class="text-left py-3 px-4 font-semibold text-gray-700">Joined</th>
        </tr>
      </thead>
      <tbody>
        ${users.map(user => `
          <tr class="border-b border-gray-100 hover:bg-gray-50 transition-colors">
            <td class="py-4 px-4 text-gray-600">${user.id}</td>
            <td class="py-4 px-4 font-semibold text-gray-900">${user.name}</td>
            <td class="py-4 px-4 text-gray-600">${user.email}</td>
            <td class="py-4 px-4 text-gray-600">${user.phone || '-'}</td>
            <td class="py-4 px-4 text-xs text-gray-500 font-mono max-w-xs truncate" title="${user.password_hash || 'N/A'}">
              ${user.password_hash ? user.password_hash.substring(0, 20) + '...' : 'N/A'}
            </td>
            <td class="py-4 px-4 text-gray-600">${new Date(user.created_at).toLocaleDateString('en-IN', { 
              day: 'numeric', 
              month: 'short', 
              year: 'numeric' 
            })}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

// Load revenue
async function loadRevenue() {
  try {
    const response = await fetch(`${API_URL}/admin/revenue`, { credentials: 'include' });
    const data = await response.json();
    
    if (data.success) {
      displayRevenueStats(data.stats);
    }
  } catch (error) {
    console.error('Failed to load revenue', error);
  }
}

// Display revenue stats
function displayRevenueStats(stats) {
  document.getElementById('totalRevenue').textContent = `₹${stats.totalRevenue || 0}`;
  document.getElementById('todayRevenue').textContent = `₹${stats.todayRevenue || 0}`;
  document.getElementById('totalOrders').textContent = stats.totalOrders || 0;
  document.getElementById('avgOrderValue').textContent = `₹${stats.avgOrderValue || 0}`;
  document.getElementById('monthRevenue').textContent = `₹${stats.monthRevenue || 0}`;
  
  const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  document.getElementById('todayDate').textContent = today;
}
