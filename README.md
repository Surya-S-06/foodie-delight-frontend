# Foodie Delight - Frontend

A modern web-based frontend for an online food ordering system, enabling customers to browse menus, place orders, and track deliveries in real-time.

## Project Overview

This is the frontend application for Foodie Delight, an online food ordering platform designed for a single restaurant. The system allows users to browse time-based menus, add items to their cart, place orders with delivery details, and track order status. An integrated admin dashboard enables restaurant staff to manage food items, update availability, and process customer orders efficiently.

The frontend is built using vanilla HTML, CSS, and JavaScript without any frameworks, ensuring lightweight performance and easy deployment. It communicates with a separate backend API for all data operations and user authentication.

## Live Demo

**Frontend Application:** [Deployed on Vercel - Add URL after deployment]

**Backend API:** [Deployed on Render - Add URL after deployment]

**Note:** The backend API must be running for full functionality. Ensure the backend is deployed and the API URL is configured in js/config.js.

## Application Pages

The application consists of the following pages:

- **Home Page** - Featured food items and restaurant highlights
- **Menu Page** - Complete food catalog with time-based availability
- **Authentication Page** - User login and registration
- **Cart Page** - Shopping cart with quantity management
- **Checkout Page** - Order placement with delivery details
- **Order Success Page** - Order confirmation and summary
- **My Orders Page** - Order history and status tracking
- **Profile Page** - User account management
- **About Page** - Restaurant information
- **Admin Dashboard** - Food and order management (admin only)

## Features

### Customer Features
- User registration and authentication
- Browse food items by category (Breakfast, Lunch, Evening, Dinner)
- Time-based food availability (items show/hide based on meal times)
- Add items to cart with quantity control
- Apply discount coupons at checkout
- Place orders with delivery address
- Track order status in real-time
- View complete order history
- Manage user profile

### Admin Features
- Secure admin login
- Add, edit, and delete food items
- Toggle food availability (manual override)
- View and manage all customer orders
- Update order status (Confirmed, Preparing, Out for Delivery, Delivered)
- View registered users
- Track revenue and order statistics
- Control restaurant open/close status

## Tech Stack

**Frontend Technologies:**
- HTML5 - Semantic markup and structure
- CSS3 - Styling with Tailwind CSS (CDN)
- JavaScript (ES6+) - Vanilla JavaScript for all functionality
- Fetch API - RESTful API communication with backend
- LocalStorage - Cart persistence and session management

**Deployment:**
- Vercel - Static site hosting and deployment

**Backend Integration:**
- REST API - Communicates with Node.js/Express backend
- Session-based authentication - Secure user sessions with cookies

## Author

**Surya Prakash S**

This project was developed as part of an internship/academic project to demonstrate full-stack web development skills, including frontend design, API integration, user authentication, and deployment practices.
