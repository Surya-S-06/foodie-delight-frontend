// API Configuration
// For production, replace with your actual backend URL
// Example: 'https://your-backend.railway.app' or 'https://api.yourdomain.com'
const API_BASE_URL = window.location.hostname === 'localhost' 
  ? 'http://localhost:3000'  // Development
  : 'https://foodie-delight-backend-production.up.railway.app';  // Railway backend

// Fetch wrapper with credentials for authenticated requests
async function apiFetch(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions = {
    credentials: 'include', // Important for cookies/sessions
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    }
  };

  const response = await fetch(url, { ...defaultOptions, ...options });
  
  // Handle common errors
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(error.message || `HTTP ${response.status}`);
  }
  
  return response.json();
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { API_BASE_URL, apiFetch };
}
