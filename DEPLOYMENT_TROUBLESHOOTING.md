# 🔧 Deployment Troubleshooting Guide

**Created by Aayush Vaghela (@AAYUSH412)**

This guide helps you diagnose and fix common deployment issues.

---

## 📋 Quick Diagnostics

### ✅ Check Backend Health
```bash
curl https://your-api.onrender.com/health
# Expected: {"status":"OK","message":"Server is running"}
```

### ✅ Check Database Connection
```bash
curl -X POST https://your-api.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@college.edu","password":"admin123"}'
# Expected: JWT token and user data
```

### ✅ Check Frontend Build
```bash
# In client or admin directory
npm run build
# Should complete without errors
```

---

## 🚨 Common Issues & Solutions

### 1️⃣ Backend Issues (Render)

#### ❌ Issue: Application Failed to Start
**Symptoms:**
- Render shows "Deploy failed"
- Logs show "Error: Cannot find module"

**Solutions:**
```bash
# A. Check package.json has all dependencies
cd server
npm install
npm run build  # Test locally

# B. Verify Dockerfile.render exists
ls -la Dockerfile.render

# C. Check render.yaml configuration
cat render.yaml
```

**Fix in Render:**
1. Go to Environment tab
2. Verify `NODE_ENV=production`
3. Check build command: `npm ci --only=production`
4. Check start command: `npm start`
5. Manual redeploy

---

#### ❌ Issue: Cannot Connect to MongoDB
**Symptoms:**
- Logs show "MongoServerError: Authentication failed"
- Backend starts but can't access data

**Solutions:**

**A. Check Connection String:**
```env
# WRONG:
MONGODB_URI=mongodb+srv://admin:<password>@cluster.mongodb.net/

# CORRECT:
MONGODB_URI=mongodb+srv://admin:ACTUAL_PASSWORD@cluster0.xxxxx.mongodb.net/attendance_system?retryWrites=true&w=majority
```

**B. Verify MongoDB Atlas Settings:**
1. Go to MongoDB Atlas → Network Access
2. Ensure `0.0.0.0/0` is allowed (or add Render's IPs)
3. Go to Database Access
4. Verify user has "Atlas Admin" privileges
5. Check password doesn't contain special characters (%, @, :, /)
   - If it does, URL encode them

**C. Test Connection Locally:**
```bash
# Install MongoDB Compass
# Connect using your connection string
# If it fails locally, fix MongoDB setup first
```

---

#### ❌ Issue: ImageKit Upload Fails
**Symptoms:**
- Face images don't upload
- Logs show "ImageKit authentication failed"

**Solutions:**

**Check Environment Variables:**
```bash
# In Render Dashboard → Environment
IMAGEKIT_PUBLIC_KEY=public_xxxxxxxxxx     # ✅ Correct
IMAGEKIT_PRIVATE_KEY=private_xxxxxxxxxx   # ✅ Correct
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_id  # ✅ Correct

# WRONG:
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key  # ❌ Placeholder
```

**Get Correct Keys:**
1. Login to [ImageKit.io](https://imagekit.io)
2. Go to Developer → API Keys
3. Copy exact values (including `public_` and `private_` prefixes)

---

#### ❌ Issue: CORS Errors
**Symptoms:**
- Browser console: "Access-Control-Allow-Origin"
- API works in Postman but not in browser

**Solutions:**

**Update Backend Environment Variables:**
```env
# In Render Dashboard
FRONTEND_URL=https://your-client.vercel.app      # NO trailing slash
ADMIN_URL=https://your-admin.vercel.app          # NO trailing slash

# Backend server/index.js should have:
const corsOptions = {
  origin: [
    process.env.FRONTEND_URL,
    process.env.ADMIN_URL,
    'http://localhost:5173',
    'http://localhost:5174'
  ],
  credentials: true
};
```

**Verify Settings:**
```bash
# Check Render logs for:
"CORS enabled for: https://your-client.vercel.app, https://your-admin.vercel.app"
```

---

#### ❌ Issue: Environment Variables Not Loading
**Symptoms:**
- Logs show "undefined" for environment variables
- Features that need config fail

**Solutions:**

**In Render Dashboard:**
1. Go to Environment tab
2. Click each variable → Edit
3. Ensure no extra spaces or quotes
4. Click "Save Changes" (triggers redeploy)

**Required Variables:**
```
NODE_ENV=production
PORT=4000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your-32-character-secret
IMAGEKIT_PUBLIC_KEY=public_...
IMAGEKIT_PRIVATE_KEY=private_...
IMAGEKIT_URL_ENDPOINT=https://...
FRONTEND_URL=https://...
ADMIN_URL=https://...
```

---

### 2️⃣ Frontend Issues (Vercel)

#### ❌ Issue: Build Fails
**Symptoms:**
- Vercel deployment fails
- Error: "Module not found"

**Solutions:**

**A. Check package.json:**
```bash
# In client or admin directory
npm ci
npm run build
# Should complete without errors
```

**B. Verify Environment Variables:**
```bash
# In Vercel Project Settings → Environment Variables
VITE_API_URL=https://your-api.onrender.com  # ✅ HTTPS
VITE_IMAGEKIT_PUBLIC_KEY=public_...         # ✅ Starts with VITE_
VITE_IMAGEKIT_URL_ENDPOINT=https://...      # ✅ Full URL
```

**C. Common Mistakes:**
```env
# WRONG:
API_URL=...                    # ❌ Missing VITE_ prefix
VITE_API_URL=http://...        # ❌ Should be HTTPS for Render
VITE_API_URL=.../api           # ❌ Should not include /api path

# CORRECT:
VITE_API_URL=https://your-api.onrender.com
```

---

#### ❌ Issue: 404 on Page Refresh
**Symptoms:**
- Direct URL access shows 404
- Navigation works but refresh breaks

**Solutions:**

**Check vercel.json:**
```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

**If missing, create it:**
```bash
cd client  # or admin
# File should already exist from deployment setup
cat vercel.json
```

---

#### ❌ Issue: API Calls Fail
**Symptoms:**
- Network errors in browser console
- "Failed to fetch" errors

**Solutions:**

**A. Check API URL:**
```javascript
// In browser console
console.log(import.meta.env.VITE_API_URL)
// Should show: https://your-api.onrender.com
```

**B. Verify Backend is Running:**
```bash
curl https://your-api.onrender.com/health
```

**C. Check for Mixed Content:**
```bash
# WRONG:
VITE_API_URL=http://your-api.onrender.com  # ❌ HTTP

# CORRECT:
VITE_API_URL=https://your-api.onrender.com # ✅ HTTPS
```

---

#### ❌ Issue: Blank Page After Deploy
**Symptoms:**
- Deployment succeeds but page is blank
- No errors in Vercel logs

**Solutions:**

**A. Check Browser Console:**
```javascript
// Look for:
// 1. JavaScript errors
// 2. Failed network requests
// 3. CORS errors
```

**B. Verify Base Path:**
```javascript
// In vite.config.js
export default defineConfig({
  base: '/',  // ✅ Should be '/' not '/app' or other path
  plugins: [react()],
})
```

**C. Check Build Output:**
```bash
# In Vercel deployment logs
# Look for: "Build completed" and "Deployment ready"
```

---

### 3️⃣ Database Issues (MongoDB Atlas)

#### ❌ Issue: Connection Timeout
**Symptoms:**
- "MongoTimeoutError"
- "Could not reach MongoDB servers"

**Solutions:**

**A. Network Access:**
1. MongoDB Atlas → Network Access
2. Remove all entries
3. Add `0.0.0.0/0` (Allow from anywhere)
4. Wait 2-3 minutes for propagation

**B. Check Cluster Status:**
1. MongoDB Atlas → Database
2. Ensure cluster shows "Active" (not "Paused")
3. Free tier clusters may pause after inactivity

**C. Test Connection:**
```bash
# Use MongoDB Compass
# If it works, the issue is in your code
# If it fails, the issue is MongoDB configuration
```

---

#### ❌ Issue: Authentication Failed
**Symptoms:**
- "Authentication failed"
- "User is not authorized"

**Solutions:**

**A. Verify User Credentials:**
1. Go to Database Access
2. Delete existing user
3. Create new user:
   - Username: `admin`
   - Password: Click "Autogenerate Secure Password"
   - Save password securely
   - Built-in Role: "Atlas Admin"

**B. Update Connection String:**
```env
# Replace password in connection string
mongodb+srv://admin:NEW_PASSWORD@cluster...
```

**C. Special Characters in Password:**
```bash
# If password has special characters, encode them:
# @ → %40
# : → %3A
# / → %2F
# ? → %3F
# # → %23
# % → %25

# Example:
# Password: pass@word#123
# Encoded: pass%40word%23123
```

---

#### ❌ Issue: Database Not Found
**Symptoms:**
- Collections are empty
- "Database does not exist"

**Solutions:**

**A. Check Connection String:**
```env
# WRONG:
mongodb+srv://admin:pass@cluster.mongodb.net/?retryWrites=true

# CORRECT:
mongodb+srv://admin:pass@cluster.mongodb.net/attendance_system?retryWrites=true
#                                            ^^^^^^^^^^^^^^^^^^
#                                            Database name here
```

**B. Seed the Database:**
```bash
# In Render Dashboard → Shell (or use local with production MongoDB)
npm run seed
```

---

### 4️⃣ ImageKit Issues

#### ❌ Issue: Image Upload Fails
**Symptoms:**
- "ImageKit upload failed"
- 401 Unauthorized errors

**Solutions:**

**Check API Keys:**
```bash
# Backend (Render) needs:
IMAGEKIT_PUBLIC_KEY=public_xxxxx
IMAGEKIT_PRIVATE_KEY=private_xxxxx
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_id

# Frontend (Vercel) needs ONLY:
VITE_IMAGEKIT_PUBLIC_KEY=public_xxxxx
VITE_IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_id

# ❌ NEVER put private key in frontend!
```

**Verify in ImageKit Dashboard:**
1. Login to ImageKit.io
2. Developer → API Keys
3. Copy exact values
4. Check quota limits (free tier: 20GB/month)

---

### 5️⃣ Performance Issues

#### ❌ Issue: Slow API Response
**Symptoms:**
- Requests take 30+ seconds
- Timeout errors

**Solutions:**

**A. Render Free Tier Sleep:**
```bash
# Free tier services sleep after 15 minutes
# First request takes 30-60 seconds to wake up

# Solutions:
# 1. Upgrade to Starter plan ($7/month)
# 2. Use UptimeRobot to ping every 5 minutes
# 3. Accept cold starts on free tier
```

**B. MongoDB Slow Queries:**
```javascript
// Check if indexes exist
// In server/models/*.js
// Should have indexes defined:
userSchema.index({ email: 1 });
userSchema.index({ registrationId: 1 });
```

---

#### ❌ Issue: High Memory Usage
**Symptoms:**
- Render shows memory warnings
- Service crashes

**Solutions:**

**Optimize Code:**
```javascript
// Use streaming for large responses
// Implement pagination
// Add caching where possible
```

**Upgrade Plan:**
- Free: 512MB RAM
- Starter: 2GB RAM ($7/month)

---

## 🔍 Debugging Tools

### Backend Debugging

**View Render Logs:**
```bash
# 1. Go to Render Dashboard
# 2. Select your service
# 3. Click "Logs" tab
# 4. Look for errors
```

**Test Endpoints:**
```bash
# Health check
curl https://your-api.onrender.com/health

# Test with auth
curl https://your-api.onrender.com/api/users \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Frontend Debugging

**Browser Console:**
```javascript
// Check environment variables
console.log(import.meta.env)

// Check API calls
// Open Network tab → Filter by "Fetch/XHR"
```

**Vercel Logs:**
```bash
# 1. Go to Vercel Dashboard
# 2. Select deployment
# 3. Click "Functions" tab
# 4. Check for errors
```

### Database Debugging

**MongoDB Atlas Monitoring:**
```bash
# 1. Go to MongoDB Atlas
# 2. Click "Metrics" tab
# 3. Check:
#    - Connections
#    - Operations/second
#    - Query patterns
```

**Test Connection:**
```bash
# Use MongoDB Compass
# Connection String: Your MONGODB_URI
# If connects: MongoDB is fine, issue is in code
# If fails: Fix MongoDB configuration
```

---

## 📞 Getting Help

### Check Logs First
1. **Render**: Dashboard → Logs
2. **Vercel**: Dashboard → Deployment → Functions
3. **MongoDB**: Atlas → Metrics
4. **Browser**: DevTools → Console → Network

### Documentation
- **Render**: https://render.com/docs
- **Vercel**: https://vercel.com/docs
- **MongoDB**: https://docs.atlas.mongodb.com
- **ImageKit**: https://docs.imagekit.io

### Community Support
- GitHub Issues: Create an issue with:
  - Platform (Render/Vercel/MongoDB)
  - Error message
  - Screenshots of logs
  - Steps to reproduce

---

## ✅ Deployment Health Checklist

Run through this checklist after deployment:

- [ ] Backend health endpoint returns OK
- [ ] Database connection works
- [ ] Can login with test credentials
- [ ] Face images upload successfully
- [ ] Attendance marking works
- [ ] Events creation works
- [ ] No CORS errors in console
- [ ] All pages load correctly
- [ ] Mobile responsive works
- [ ] HTTPS enabled everywhere
- [ ] Environment variables set correctly

---

## 🚀 Performance Optimization

### Backend (Render)
- [ ] Enable compression (already in code)
- [ ] Implement caching headers
- [ ] Add database indexes (already done)
- [ ] Use pagination for large datasets
- [ ] Optimize image processing

### Frontend (Vercel)
- [ ] Enable Vercel Analytics
- [ ] Optimize images (use Vercel Image Optimization)
- [ ] Implement code splitting
- [ ] Add service worker for offline support
- [ ] Use CDN for static assets

### Database (MongoDB)
- [ ] Monitor slow queries
- [ ] Add compound indexes if needed
- [ ] Implement connection pooling (already done)
- [ ] Regular backups
- [ ] Monitor storage usage

---

**Still having issues?** 

Create a detailed issue on GitHub with:
1. Platform affected (Render/Vercel/MongoDB)
2. Complete error message and stack trace
3. Screenshots of configuration
4. Steps you've already tried
5. Environment (dev/staging/production)

---

**Created with ❤️ by Aayush Vaghela (@AAYUSH412)**
**Last Updated: January 2026**
