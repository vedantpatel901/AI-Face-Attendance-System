# 🚀 Deployment Guide - Face Recognition Attendance System
**Created by Aayush Vaghela (@AAYUSH412)**

This guide will help you deploy the complete Face Recognition Attendance System across multiple platforms:
- **Frontend (Client)** → Vercel
- **Admin Panel** → Vercel
- **Backend API** → Render.com
- **Database** → MongoDB Atlas

---

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [MongoDB Atlas Setup](#mongodb-atlas-setup)
3. [Backend Deployment (Render)](#backend-deployment-render)
4. [Client Deployment (Vercel)](#client-deployment-vercel)
5. [Admin Panel Deployment (Vercel)](#admin-panel-deployment-vercel)
6. [Post-Deployment Configuration](#post-deployment-configuration)
7. [Troubleshooting](#troubleshooting)

---

## 📦 Prerequisites

Before deploying, ensure you have:

- ✅ GitHub account with your repository
- ✅ Vercel account (sign up at https://vercel.com)
- ✅ Render account (sign up at https://render.com)
- ✅ MongoDB Atlas account (sign up at https://mongodb.com/atlas)
- ✅ ImageKit account (sign up at https://imagekit.io)
- ✅ All code committed and pushed to GitHub

---

## 🍃 MongoDB Atlas Setup

### Step 1: Create a Cluster
1. Log in to [MongoDB Atlas](https://cloud.mongodb.com)
2. Click **"Build a Database"**
3. Choose **FREE M0** cluster
4. Select your preferred **Cloud Provider** and **Region** (choose closest to Render's Oregon region)
5. Name your cluster (e.g., `face-recognition-cluster`)
6. Click **"Create"**

### Step 2: Configure Database Access
1. Go to **"Database Access"** in the left sidebar
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Set username: `admin` (or your choice)
5. Click **"Autogenerate Secure Password"** and **SAVE IT** securely
6. Set **"Database User Privileges"** to **"Atlas Admin"**
7. Click **"Add User"**

### Step 3: Configure Network Access
1. Go to **"Network Access"** in the left sidebar
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (0.0.0.0/0)
   - ⚠️ For production, restrict to your server IPs only
4. Click **"Confirm"**

### Step 4: Get Connection String
1. Go to **"Database"** → Click **"Connect"**
2. Choose **"Connect your application"**
3. Copy the connection string (looks like):
   ```
   mongodb+srv://admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
4. Replace `<password>` with your actual password
5. Add database name before the `?`:
   ```
   mongodb+srv://admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/attendance_system?retryWrites=true&w=majority
   ```
6. **Save this connection string** - you'll need it for Render

---

## 🔧 Backend Deployment (Render)

### Step 1: Prepare Repository
1. Ensure `Dockerfile.render` and `render.yaml` are in your `server` folder
2. Push all changes to GitHub:
   ```bash
   git add .
   git commit -m "Add Render deployment configuration"
   git push origin main
   ```

### Step 2: Create Web Service
1. Log in to [Render Dashboard](https://dashboard.render.com)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Select your repository: `Face-Recognition-Attendance-System`

### Step 3: Configure Service
Fill in the following settings:

**Basic Settings:**
- **Name**: `face-recognition-api` (or your choice)
- **Region**: `Oregon (US West)`
- **Branch**: `main`
- **Root Directory**: `server`
- **Runtime**: `Docker`
- **Dockerfile Path**: `./Dockerfile.render`

**Instance Type:**
- **Plan**: `Free` (or Starter for better performance)

### Step 4: Environment Variables
Click **"Advanced"** → Add these environment variables:

| Key | Value | Notes |
|-----|-------|-------|
| `NODE_ENV` | `production` | - |
| `PORT` | `4000` | - |
| `MONGODB_URI` | `mongodb+srv://admin:PASSWORD@cluster...` | From MongoDB Atlas |
| `JWT_SECRET` | Generate 32+ character string | Use: `openssl rand -base64 32` |
| `IMAGEKIT_PUBLIC_KEY` | Your ImageKit public key | From ImageKit.io dashboard |
| `IMAGEKIT_PRIVATE_KEY` | Your ImageKit private key | From ImageKit.io dashboard |
| `IMAGEKIT_URL_ENDPOINT` | `https://ik.imagekit.io/your_id` | From ImageKit.io dashboard |
| `FRONTEND_URL` | `https://your-client.vercel.app` | Will update after client deployment |
| `ADMIN_URL` | `https://your-admin.vercel.app` | Will update after admin deployment |

**Generate JWT Secret:**
```bash
# Run this in your terminal
openssl rand -base64 32
```

### Step 5: Deploy
1. Click **"Create Web Service"**
2. Wait 5-10 minutes for the build to complete
3. Once deployed, you'll get a URL like: `https://face-recognition-api.onrender.com`
4. **Save this URL** - you'll need it for frontend deployments

### Step 6: Verify Backend
Test your API:
```bash
curl https://your-api.onrender.com/health
```

Should return: `{"status":"OK","message":"Server is running"}`

---

## 🎨 Client Deployment (Vercel)

### Step 1: Prepare Client
1. Ensure `vercel.json` exists in the `client` folder
2. Update `client/.env.production` with your Render API URL:
   ```env
   VITE_API_URL=https://your-api.onrender.com
   ```

### Step 2: Deploy to Vercel
1. Log in to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New..."** → **"Project"**
3. Import your GitHub repository
4. **Framework Preset**: Vite
5. **Root Directory**: `client`
6. **Build Command**: `npm run build`
7. **Output Directory**: `dist`
8. **Install Command**: `npm install`

### Step 3: Configure Environment Variables
In Vercel project settings → **Environment Variables**, add:

| Name | Value |
|------|-------|
| `VITE_API_URL` | `https://your-api.onrender.com` |
| `VITE_APP_NAME` | `Face Recognition Attendance System` |
| `VITE_IMAGEKIT_PUBLIC_KEY` | Your ImageKit public key |
| `VITE_IMAGEKIT_URL_ENDPOINT` | `https://ik.imagekit.io/your_id` |

### Step 4: Deploy
1. Click **"Deploy"**
2. Wait for deployment (usually 2-3 minutes)
3. Once complete, you'll get a URL like: `https://face-recognition-client.vercel.app`
4. **Save this URL** for backend CORS configuration

### Step 5: Configure Custom Domain (Optional)
1. Go to **Settings** → **Domains**
2. Add your custom domain (e.g., `app.yourdomain.com`)
3. Follow Vercel's DNS configuration instructions

---

## 👨‍💼 Admin Panel Deployment (Vercel)

### Step 1: Prepare Admin Panel
1. Ensure `vercel.json` exists in the `admin` folder
2. Update `admin/.env.production` with your Render API URL

### Step 2: Deploy to Vercel
1. In Vercel Dashboard, click **"Add New..."** → **"Project"**
2. Import the same GitHub repository
3. **Framework Preset**: Vite
4. **Root Directory**: `admin`
5. **Build Command**: `npm run build`
6. **Output Directory**: `dist`
7. **Install Command**: `npm install`

### Step 3: Configure Environment Variables
Add the same environment variables as the client:

| Name | Value |
|------|-------|
| `VITE_API_URL` | `https://your-api.onrender.com` |
| `VITE_APP_NAME` | `Face Recognition Admin Panel` |
| `VITE_IMAGEKIT_PUBLIC_KEY` | Your ImageKit public key |
| `VITE_IMAGEKIT_URL_ENDPOINT` | `https://ik.imagekit.io/your_id` |

### Step 4: Deploy
1. Click **"Deploy"**
2. Once complete, you'll get a URL like: `https://face-recognition-admin.vercel.app`
3. **Save this URL** for backend CORS configuration

---

## ⚙️ Post-Deployment Configuration

### Step 1: Update Backend CORS URLs
1. Go back to **Render Dashboard** → Your API service
2. Go to **Environment** tab
3. Update these variables with your actual Vercel URLs:
   - `FRONTEND_URL`: `https://your-client.vercel.app`
   - `ADMIN_URL`: `https://your-admin.vercel.app`
4. Click **"Save Changes"**
5. Service will automatically redeploy

### Step 2: Seed Database (First Time Only)
1. In Render Dashboard, go to your service
2. Click **"Shell"** tab (or use Render SSH)
3. Run the seeding command:
   ```bash
   npm run seed
   ```
4. This creates sample data with these credentials:
   - **Admin**: `admin@college.edu` / `admin123`
   - **Faculty**: `facultyfacerecognition@gmail.com` / `facultyface123`
   - **Student**: `facerecognition@gmail.com` / `facestudent123`

### Step 3: Test Everything
1. **Test Client App**:
   - Visit your client URL
   - Try logging in with student credentials
   - Test attendance marking

2. **Test Admin Panel**:
   - Visit your admin URL
   - Login with admin credentials
   - Verify dashboard loads
   - Check users, events, attendance sections

3. **Test API**:
   ```bash
   curl https://your-api.onrender.com/health
   curl https://your-api.onrender.com/api/auth/login -X POST \
     -H "Content-Type: application/json" \
     -d '{"email":"admin@college.edu","password":"admin123"}'
   ```

---

## 🔒 Security Checklist

After deployment, ensure:

- ✅ Changed all default passwords
- ✅ JWT_SECRET is a strong random string
- ✅ MongoDB has secure password
- ✅ MongoDB Network Access is configured properly
- ✅ ImageKit API keys are kept secret
- ✅ Environment variables are not exposed in frontend code
- ✅ HTTPS is enabled on all domains (Vercel/Render do this by default)
- ✅ CORS is configured only for your domains

---

## 🔄 CI/CD - Automatic Deployments

Both Vercel and Render support automatic deployments:

### Vercel (Client & Admin)
- **Automatic**: Pushes to `main` branch auto-deploy
- **Preview**: Pull requests create preview deployments
- **Rollback**: One-click rollback to previous versions

### Render (Backend)
- **Automatic**: Pushes to `main` branch auto-deploy
- **Manual**: Can disable auto-deploy in settings
- **Logs**: Real-time logs in dashboard

**To trigger deployment:**
```bash
git add .
git commit -m "Update: your changes"
git push origin main
```

---

## 📊 Monitoring & Logs

### Render Logs
1. Go to Render Dashboard → Your service
2. Click **"Logs"** tab
3. View real-time server logs
4. Use filters to search errors

### Vercel Logs
1. Go to Vercel Dashboard → Your project
2. Click **"Deployments"** → Select deployment
3. View build and runtime logs
4. Check **"Functions"** tab for serverless logs

### MongoDB Monitoring
1. MongoDB Atlas Dashboard
2. **Metrics** tab shows:
   - Connections
   - Operations/second
   - Query performance

---

## 🐛 Troubleshooting

### Issue: Backend Not Connecting to MongoDB
**Solution:**
1. Verify `MONGODB_URI` is correct in Render
2. Check MongoDB Atlas → Network Access allows 0.0.0.0/0
3. Ensure database name is in connection string
4. Check Render logs for connection errors

### Issue: Client Can't Reach API
**Solution:**
1. Verify `VITE_API_URL` is set correctly in Vercel
2. Check backend CORS settings allow your client domain
3. Ensure backend is running (check Render dashboard)
4. Test API directly: `curl https://your-api.onrender.com/health`

### Issue: 404 on Client Routes
**Solution:**
1. Ensure `vercel.json` has proper rewrites configuration
2. Redeploy if configuration was changed

### Issue: Environment Variables Not Working
**Solution:**
1. Vercel: Must prefix with `VITE_` for Vite apps
2. Redeploy after adding environment variables
3. Check build logs to verify variables are set

### Issue: Render Free Tier Sleeps
**Solution:**
- Free tier services sleep after 15 minutes of inactivity
- First request takes 30-60 seconds to wake up
- Upgrade to Starter plan ($7/month) for always-on service
- Or use a ping service (e.g., UptimeRobot) to keep it awake

### Issue: ImageKit Upload Fails
**Solution:**
1. Verify API keys in all environments
2. Check ImageKit.io dashboard for quota limits
3. Ensure public key is in frontend, private key only in backend

---

## 🚀 Performance Optimization

### Backend (Render)
- **Free Tier**: 512MB RAM, shared CPU
- **Starter**: $7/month, 2GB RAM, better performance
- **Enable Caching**: Already configured in code
- **Database Indexes**: Already set up in models

### Frontend (Vercel)
- **Free Tier**: Generous limits for most projects
- **Automatic CDN**: Global edge network
- **Image Optimization**: Use Vercel's built-in image optimization
- **Code Splitting**: Already configured in Vite

### Database (MongoDB Atlas)
- **Free Tier**: 512MB storage, shared cluster
- **Indexes**: Already defined in Mongoose schemas
- **Connection Pooling**: Configured in backend

---

## 📝 URLs Summary

After deployment, save these URLs:

```
Backend API:    https://your-api.onrender.com
Client App:     https://your-client.vercel.app
Admin Panel:    https://your-admin.vercel.app
MongoDB:        mongodb+srv://...
ImageKit:       https://ik.imagekit.io/your_id
```

---

## 🆘 Support & Resources

### Documentation
- **Vercel Docs**: https://vercel.com/docs
- **Render Docs**: https://render.com/docs
- **MongoDB Atlas**: https://docs.atlas.mongodb.com
- **Vite Docs**: https://vitejs.dev/guide

### Community
- GitHub Issues: [Your Repository Issues]
- Discord/Slack: [If you have a community]

---

## 🎉 Deployment Complete!

Your Face Recognition Attendance System is now live! 🚀

**Next Steps:**
1. ✅ Test all functionality
2. ✅ Change default passwords
3. ✅ Set up custom domains (optional)
4. ✅ Configure monitoring/alerts
5. ✅ Share with users!

---

**Created with ❤️ by Aayush Vaghela (@AAYUSH412)**
**Version: 1.0.0**
**Last Updated: January 2026**
