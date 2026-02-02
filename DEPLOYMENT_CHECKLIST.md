# 🚀 Deployment Checklist - Foodie Delight Frontend

Use this checklist before deploying to production.

---

## ✅ Pre-Deployment Checklist

### 1. Configuration

- [ ] Update `js/config.js` with production backend URL
- [ ] Verify `API_BASE_URL` points to correct backend
- [ ] Test API connection in browser console
- [ ] Confirm backend CORS allows your Vercel domain

### 2. Code Quality

- [ ] No console errors in browser
- [ ] All images load correctly
- [ ] No hardcoded localhost URLs (except in config.js)
- [ ] All pages load without errors
- [ ] Mobile responsive design works

### 3. Functionality Testing

#### User Flow
- [ ] Homepage loads with featured items
- [ ] User can sign up successfully
- [ ] User can login successfully
- [ ] Menu displays food items correctly
- [ ] Time-based availability works
- [ ] Add to cart functionality works
- [ ] Cart persists across pages
- [ ] Checkout process completes
- [ ] Order success page displays
- [ ] Orders appear in "My Orders"
- [ ] User can view profile
- [ ] Logout works correctly

#### Admin Flow
- [ ] Admin can login with credentials
- [ ] Food management works (add/edit/delete)
- [ ] Toggle food status works
- [ ] Orders list loads correctly
- [ ] Order status update works
- [ ] Users list displays
- [ ] Revenue stats display
- [ ] Restaurant status toggle works

### 4. Backend Integration

- [ ] Backend is deployed and accessible
- [ ] Backend CORS configuration includes frontend domain
- [ ] Session cookies work cross-origin
- [ ] All API endpoints respond correctly
- [ ] Authentication persists across requests

### 5. Files & Assets

- [ ] All HTML files present (10 files)
- [ ] All JS files present (6 files)
- [ ] All food images present (29 images)
- [ ] `vercel.json` configured correctly
- [ ] `.gitignore` excludes node_modules
- [ ] `package.json` has correct scripts

### 6. Documentation

- [ ] README.md is complete and professional
- [ ] Demo credentials are documented
- [ ] Installation instructions are clear
- [ ] Deployment guide is included
- [ ] Troubleshooting section is helpful

---

## 🔧 Vercel Deployment Steps

### Step 1: Prepare Repository

```bash
# Ensure all changes are committed
git add .
git commit -m "Prepare for production deployment"
git push origin main
```

### Step 2: Import to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Configure project settings:
   - **Framework Preset:** Other
   - **Root Directory:** ./
   - **Build Command:** (leave empty)
   - **Output Directory:** ./

### Step 3: Update Configuration

After deployment, update `js/config.js`:

```javascript
const API_BASE_URL = window.location.hostname === 'localhost' 
  ? 'http://localhost:3000'
  : 'https://your-backend-url.onrender.com';  // Update this!
```

Commit and push:

```bash
git add js/config.js
git commit -m "Update production API URL"
git push origin main
```

Vercel will auto-deploy the update.

### Step 4: Update Backend CORS

In your backend, add Vercel domain to CORS:

```javascript
app.use(cors({
  origin: [
    'http://localhost:8080',
    'https://your-app.vercel.app'  // Add your Vercel URL
  ],
  credentials: true
}));
```

### Step 5: Test Production

- [ ] Visit your Vercel URL
- [ ] Test user signup/login
- [ ] Test adding items to cart
- [ ] Test placing an order
- [ ] Test admin login
- [ ] Check browser console for errors

---

## 🐛 Common Issues & Solutions

### Issue: CORS Error

**Symptom:** `Access-Control-Allow-Origin` error in console

**Solution:**
1. Add your Vercel domain to backend CORS
2. Ensure `credentials: true` in backend CORS
3. Redeploy backend

### Issue: Session Not Working

**Symptom:** User logged out on page refresh

**Solution:**
1. Check backend session cookie settings
2. Ensure `sameSite: 'none'` and `secure: true`
3. Verify all fetch requests include `credentials: 'include'`

### Issue: API Calls Failing

**Symptom:** 404 or network errors

**Solution:**
1. Verify `API_BASE_URL` in `js/config.js`
2. Check backend is deployed and running
3. Test backend URL directly in browser

### Issue: Images Not Loading

**Symptom:** Broken image icons

**Solution:**
1. Ensure images are committed to Git
2. Check image paths are relative
3. Verify images exist in `images/food/` folder

---

## 📊 Post-Deployment Verification

### Performance Check

- [ ] Lighthouse score > 90
- [ ] Page load time < 3 seconds
- [ ] No console errors
- [ ] All images optimized

### Security Check

- [ ] No API keys in frontend code
- [ ] HTTPS enabled (Vercel default)
- [ ] CORS properly configured
- [ ] Session cookies secure

### Functionality Check

- [ ] All user flows work
- [ ] Admin panel accessible
- [ ] Orders process correctly
- [ ] Cart persists properly

---

## 🎉 Deployment Complete!

Once all checks pass:

1. Update README with live demo link
2. Add screenshots to repository
3. Share your project!

**Live Demo:** `https://your-app.vercel.app`

---

## 📞 Need Help?

- Check [Vercel Documentation](https://vercel.com/docs)
- Review backend logs on Render
- Check browser Network tab for API errors
- Verify CORS configuration

---

**Last Updated:** [Add date after deployment]
