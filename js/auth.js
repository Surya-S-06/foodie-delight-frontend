// Authentication utility functions
// API_BASE_URL is loaded from config.js (must be included before this file)
const API_URL = `${API_BASE_URL}/api`;

// Check if user is authenticated
async function checkAuth() {
  try {
    const response = await fetch(`${API_URL}/auth/status`, {
      credentials: 'include'
    });
    const data = await response.json();
    return data.authenticated ? data.user : null;
  } catch (error) {
    console.error('Auth check error:', error);
    return null;
  }
}

// Logout function
async function logout() {
  try {
    const response = await fetch(`${API_URL}/auth/logout`, {
      method: 'POST',
      credentials: 'include'
    });
    const data = await response.json();
    
    if (data.success) {
      localStorage.removeItem('user');
      window.location.href = 'index.html';
    }
  } catch (error) {
    console.error('Logout error:', error);
    alert('Error logging out. Please try again.');
  }
}

// Require authentication (redirect to login if not authenticated)
async function requireAuth(redirectUrl = null) {
  const user = await checkAuth();
  if (!user) {
    if (redirectUrl) {
      localStorage.setItem('authRedirect', redirectUrl);
    }
    window.location.href = 'auth.html';
    return false;
  }
  return true;
}

// Update navigation based on auth status
async function updateNavigation() {
  const user = await checkAuth();
  
  // Find all navigation elements
  const navLinks = document.querySelectorAll('.nav-auth-links');
  
  navLinks.forEach(navElement => {
    if (user) {
      // User is logged in - show profile, orders, logout
      navElement.innerHTML = `
        <a href="profile.html" class="text-gray-700 hover:text-primary font-medium transition-colors">Profile</a>
        <a href="orders.html" class="text-gray-700 hover:text-primary font-medium transition-colors">My Orders</a>
        <button onclick="logout()" class="text-gray-700 hover:text-primary font-medium transition-colors">Logout</button>
      `;
    } else {
      // User is not logged in - show login button
      navElement.innerHTML = `
        <a href="auth.html" class="text-gray-700 hover:text-primary font-medium transition-colors">Login</a>
      `;
    }
  });
}

// Initialize auth on page load
document.addEventListener('DOMContentLoaded', () => {
  updateNavigation();
});
