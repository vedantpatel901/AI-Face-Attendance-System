# 🌍 Environment Variables Reference

## 📱 Client (Vercel)

### Required Variables
```env
# API Configuration
VITE_API_URL=https://your-backend-api.onrender.com

# Application Name
VITE_APP_NAME=Face Recognition Attendance System

# ImageKit Configuration (Face Image Storage)
VITE_IMAGEKIT_PUBLIC_KEY=public_xxxxxxxxxxxx
VITE_IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_imagekit_id
```

### How to Set in Vercel:
1. Go to Project Settings → Environment Variables
2. Add each variable with its value
3. Select all environments (Production, Preview, Development)
4. Click "Save"

---

## 👨‍💼 Admin Panel (Vercel)

### Required Variables
```env
# API Configuration
VITE_API_URL=https://your-backend-api.onrender.com

# Application Name
VITE_APP_NAME=Face Recognition Admin Panel

# ImageKit Configuration
VITE_IMAGEKIT_PUBLIC_KEY=public_xxxxxxxxxxxx
VITE_IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_imagekit_id
```

### How to Set in Vercel:
Same as Client (separate Vercel project)

---

## 🔧 Backend (Render)

### Required Variables
```env
# Environment
NODE_ENV=production
PORT=4000

# Database Configuration
MONGODB_URI=mongodb+srv://admin:PASSWORD@cluster0.xxxxx.mongodb.net/attendance_system?retryWrites=true&w=majority

# Security - JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-minimum-32-characters-long

# ImageKit Configuration (Full Access)
IMAGEKIT_PUBLIC_KEY=public_xxxxxxxxxxxx
IMAGEKIT_PRIVATE_KEY=private_xxxxxxxxxxxx
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_imagekit_id

# CORS - Frontend URLs
FRONTEND_URL=https://your-client-app.vercel.app
ADMIN_URL=https://your-admin-panel.vercel.app

# Optional - Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_specific_password
```

### How to Set in Render:
1. Go to your Web Service → Environment tab
2. Click "Add Environment Variable"
3. Add key-value pairs
4. Click "Save Changes" (triggers redeploy)

---

## 🔑 How to Get Each Value

### VITE_API_URL
- **Source**: Your Render backend URL
- **Format**: `https://your-service-name.onrender.com`
- **Get it**: After deploying backend to Render
- **Example**: `https://face-recognition-api.onrender.com`

### MONGODB_URI
- **Source**: MongoDB Atlas
- **Steps**:
  1. Login to MongoDB Atlas
  2. Go to Database → Connect
  3. Choose "Connect your application"
  4. Copy connection string
  5. Replace `<password>` with your actual password
  6. Add database name: `/attendance_system` before `?`
- **Format**: `mongodb+srv://username:password@cluster.mongodb.net/dbname?options`

### JWT_SECRET
- **Generate**: Run this command in terminal
  ```bash
  openssl rand -base64 32
  ```
- **Output**: Random 32+ character string
- **Example**: `8Zx9yK3mN5pQ7rS2tU4vW6xY8zA1bC3dE5fG7hJ9k`
- **Important**: Never share or commit this to Git!

### ImageKit Keys
- **Source**: ImageKit.io Dashboard
- **Steps**:
  1. Login to [ImageKit.io](https://imagekit.io)
  2. Go to Developer Options → API Keys
  3. Copy:
     - **Public Key**: Starts with `public_`
     - **Private Key**: Starts with `private_`
     - **URL Endpoint**: Your ImageKit URL
- **URL Format**: `https://ik.imagekit.io/your_unique_id`

### FRONTEND_URL / ADMIN_URL
- **Source**: Your Vercel deployment URLs
- **Get it**: After deploying to Vercel
- **Format**: `https://your-project.vercel.app`
- **Note**: Update these in Render after Vercel deployment

### SMTP Configuration (Optional)
- **For Gmail**:
  1. Enable 2-Factor Authentication
  2. Generate App Password:
     - Google Account → Security
     - App Passwords (search for it)
     - Generate new app password
  3. Use generated password in `SMTP_PASS`
- **Settings**:
  ```env
  SMTP_HOST=smtp.gmail.com
  SMTP_PORT=587
  SMTP_USER=your.email@gmail.com
  SMTP_PASS=xxxx xxxx xxxx xxxx  (16 character app password)
  ```

---

## 🚨 Security Best Practices

### ✅ DO:
- Generate strong JWT_SECRET (32+ characters)
- Use environment variables for all secrets
- Use different secrets for dev/staging/production
- Rotate credentials periodically
- Keep MongoDB password complex
- Restrict MongoDB network access

### ❌ DON'T:
- Commit `.env` files to Git
- Use the same JWT_SECRET everywhere
- Share secrets in public channels
- Use weak passwords
- Expose private keys in frontend code
- Use default/example credentials in production

---

## 📝 Environment Files Checklist

### Frontend Projects (Client & Admin)
```
✅ .env.local          (local development - gitignored)
✅ .env.production     (template - can be committed)
✅ .env.example        (example - committed to Git)
❌ .env                (should be gitignored)
```

### Backend Project
```
✅ .env.local          (local development - gitignored)
✅ .env.example        (example - committed)
❌ .env                (should be gitignored)
```

---

## 🔍 Verification Commands

### Test Backend Environment:
```bash
# Health check
curl https://your-api.onrender.com/health

# Should return: {"status":"OK","message":"Server is running"}
```

### Test Database Connection:
```bash
# Login test (use your seeded credentials)
curl -X POST https://your-api.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"your-test-email","password":"your-test-password"}'

# Should return: JWT token and user data
```

### Test Frontend API Connection:
1. Open browser console on your Vercel app
2. Check Network tab for API calls
3. Verify calls go to correct backend URL
4. Check for CORS errors

---

## 🆘 Common Issues

### Issue: "VITE_API_URL is undefined"
**Solution**: 
- Ensure variable starts with `VITE_` prefix
- Redeploy after adding environment variable
- Check Vercel build logs

### Issue: "MongoDB connection failed"
**Solution**:
- Verify connection string format
- Check MongoDB Atlas network access
- Ensure password doesn't contain special characters (or URL encode them)
- Verify database name is included

### Issue: "JWT malformed"
**Solution**:
- Verify JWT_SECRET is set in backend
- Check it's the same across all backend instances
- Ensure it's long enough (32+ characters)

### Issue: "ImageKit upload failed"
**Solution**:
- Frontend needs PUBLIC key only
- Backend needs PUBLIC + PRIVATE keys
- Verify keys are correct (no extra spaces)
- Check ImageKit dashboard for quota limits

---

## 📋 Quick Copy-Paste Templates

### For Vercel (Client/Admin):
```
VITE_API_URL=
VITE_APP_NAME=
VITE_IMAGEKIT_PUBLIC_KEY=
VITE_IMAGEKIT_URL_ENDPOINT=
```

### For Render (Backend):
```
NODE_ENV=production
PORT=4000
MONGODB_URI=
JWT_SECRET=
IMAGEKIT_PUBLIC_KEY=
IMAGEKIT_PRIVATE_KEY=
IMAGEKIT_URL_ENDPOINT=
FRONTEND_URL=
ADMIN_URL=
```

---

**Created by Aayush Vaghela (@AAYUSH412)**
**Last Updated: January 2026**
