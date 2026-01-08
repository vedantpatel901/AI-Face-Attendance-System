# 🚀 Quick Deployment Checklist

## ☑️ Pre-Deployment
- [ ] All code committed and pushed to GitHub
- [ ] MongoDB Atlas account created
- [ ] Vercel account created
- [ ] Render account created
- [ ] ImageKit account created and configured

## 🍃 MongoDB Atlas (10 minutes)
- [ ] Create free M0 cluster
- [ ] Add database user (save credentials)
- [ ] Configure network access (0.0.0.0/0)
- [ ] Copy connection string
- [ ] Add database name to connection string

## 🔧 Backend - Render (15 minutes)
- [ ] Create new Web Service
- [ ] Connect GitHub repository
- [ ] Set root directory to `server`
- [ ] Select Docker runtime
- [ ] Add all environment variables:
  - [ ] `NODE_ENV=production`
  - [ ] `PORT=4000`
  - [ ] `MONGODB_URI` (from Atlas)
  - [ ] `JWT_SECRET` (generate secure key)
  - [ ] `IMAGEKIT_PUBLIC_KEY`
  - [ ] `IMAGEKIT_PRIVATE_KEY`
  - [ ] `IMAGEKIT_URL_ENDPOINT`
  - [ ] `FRONTEND_URL` (placeholder, update later)
  - [ ] `ADMIN_URL` (placeholder, update later)
- [ ] Deploy service
- [ ] Save API URL
- [ ] Test health endpoint

## 🎨 Client - Vercel (10 minutes)
- [ ] Import GitHub repository
- [ ] Set root directory to `client`
- [ ] Set framework to Vite
- [ ] Add environment variables:
  - [ ] `VITE_API_URL` (your Render URL)
  - [ ] `VITE_APP_NAME`
  - [ ] `VITE_IMAGEKIT_PUBLIC_KEY`
  - [ ] `VITE_IMAGEKIT_URL_ENDPOINT`
- [ ] Deploy
- [ ] Save client URL
- [ ] Test login functionality

## 👨‍💼 Admin Panel - Vercel (10 minutes)
- [ ] Import same GitHub repository
- [ ] Set root directory to `admin`
- [ ] Set framework to Vite
- [ ] Add same environment variables as client
- [ ] Deploy
- [ ] Save admin URL
- [ ] Test admin dashboard

## ⚙️ Post-Deployment (5 minutes)
- [ ] Update backend `FRONTEND_URL` in Render
- [ ] Update backend `ADMIN_URL` in Render
- [ ] Seed database (first time only): `npm run seed`
- [ ] Test student login
- [ ] Test admin login
- [ ] Verify face recognition upload
- [ ] Check attendance marking
- [ ] Verify events functionality

## 🔒 Security
- [ ] Change all default passwords
- [ ] Verify MongoDB access is restricted
- [ ] Check CORS configuration
- [ ] Verify JWT_SECRET is secure
- [ ] Test authentication on all platforms

## ✅ Final Verification
- [ ] Client app loads correctly
- [ ] Admin panel loads correctly
- [ ] API responds to health check
- [ ] Database connection is stable
- [ ] Face uploads work
- [ ] Attendance marking works
- [ ] Events creation/management works

## 📋 Save These URLs
```
Backend:  https://_____.onrender.com
Client:   https://_____.vercel.app
Admin:    https://_____.vercel.app
MongoDB:  mongodb+srv://_____
```

## 🎉 You're Live!
Total Time: ~50 minutes

---

**Default Credentials (Change After First Login):**
- Admin: `admin@college.edu` / `admin123`
- Faculty: `facultyfacerecognition@gmail.com` / `facultyface123`
- Student: `facerecognition@gmail.com` / `facestudent123`
