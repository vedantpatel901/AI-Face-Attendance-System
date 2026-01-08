# 🚀 Deployment Commands Reference

Quick reference for all deployment-related commands.

---

## 📦 Pre-Deployment

### Commit & Push
```bash
# Check status
git status

# Add all changes
git add .

# Commit
git commit -m "Add deployment configurations"

# Push to GitHub
git push origin main
```

### Local Testing
```bash
# Test client build
cd client && npm run build

# Test admin build
cd admin && npm run build

# Test server
cd server && npm start
```

---

## 🔑 Generate Secrets

### JWT Secret
```bash
# Generate secure 32-character secret
openssl rand -base64 32
```

### Password Hash
```bash
# Generate bcrypt hash (if needed)
node -e "const bcrypt = require('bcryptjs'); console.log(bcrypt.hashSync('your-password', 10))"
```

---

## 🌐 Vercel Commands

### Deploy Client
```bash
cd client

# Install Vercel CLI (optional)
npm install -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Deploy Admin
```bash
cd admin

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Vercel Environment Variables
```bash
# Set via CLI
vercel env add VITE_API_URL

# Or in Vercel Dashboard:
# Project Settings → Environment Variables
```

---

## 🔧 Render Commands

### Deploy via Dashboard
1. New Web Service → Connect GitHub
2. Configure and deploy

### Manual Deploy Trigger
```bash
# Via Render Dashboard
# Your Service → Manual Deploy → Deploy latest commit
```

### View Logs
```bash
# Via Render Dashboard
# Your Service → Logs

# Or use Render CLI (optional)
render logs -t web -s your-service-name
```

### Shell Access
```bash
# Via Render Dashboard
# Your Service → Shell

# Run commands
npm run seed
node --version
```

---

## 🍃 MongoDB Commands

### Connection Test
```bash
# Using MongoDB Compass
# Enter connection string and click "Connect"

# Using mongo shell
mongosh "mongodb+srv://admin:password@cluster.mongodb.net/attendance_system"
```

### Database Operations
```bash
# Via Render Shell or local with production DB
npm run seed              # Seed database
node -e "console.log(process.env.MONGODB_URI)"  # Check connection string
```

---

## ☁️ ImageKit Commands

### Test Upload (via curl)
```bash
curl -X POST https://upload.imagekit.io/api/v1/files/upload \
  -u private_key: \
  -F 'file=@/path/to/image.jpg' \
  -F 'fileName=test.jpg'
```

### Get Account Details
```bash
# Via ImageKit Dashboard
# Developer → API Keys
```

---

## 🧪 Testing Deployments

### Backend Health Check
```bash
# Health endpoint
curl https://your-api.onrender.com/health

# Expected: {"status":"OK","message":"Server is running"}
```

### Test Authentication
```bash
# Login test
curl -X POST https://your-api.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@college.edu","password":"admin123"}'

# Expected: JWT token and user data
```

### Test Protected Endpoint
```bash
# Get users (requires auth)
curl https://your-api.onrender.com/api/users \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Frontend Test
```bash
# Just visit in browser
# Client: https://your-client.vercel.app
# Admin: https://your-admin.vercel.app
```

---

## 🔍 Debugging Commands

### Check Environment Variables

**Vercel:**
```bash
# Via Vercel CLI
vercel env ls

# Or check in browser console
console.log(import.meta.env)
```

**Render:**
```bash
# Via Render Shell
printenv | grep -E "MONGODB|JWT|IMAGEKIT"

# Or view in Dashboard
# Environment tab
```

### View Logs

**Render:**
```bash
# Via Dashboard: Logs tab
# Or use Render CLI
render logs -t web -s your-service-name --tail
```

**Vercel:**
```bash
# Via Dashboard: Deployment → Functions
# Or use Vercel CLI
vercel logs your-deployment-url
```

**MongoDB:**
```bash
# Via Atlas Dashboard
# Metrics tab → View slow queries
```

---

## 🔄 Update Deployments

### Update Client
```bash
cd client

# Make changes
# ... edit files ...

# Commit and push (auto-deploys)
git add .
git commit -m "Update client"
git push origin main

# Or manual deploy
vercel --prod
```

### Update Admin
```bash
cd admin
# Same as client
git add .
git commit -m "Update admin"
git push origin main
```

### Update Backend
```bash
cd server
# Commit and push (auto-deploys on Render)
git add .
git commit -m "Update backend"
git push origin main

# Or manual deploy in Render Dashboard
```

### Update Environment Variables

**Vercel:**
```bash
# Via Dashboard
# Settings → Environment Variables → Edit

# Then redeploy
vercel --prod
```

**Render:**
```bash
# Via Dashboard
# Environment tab → Edit variable → Save
# Auto-redeploys
```

---

## 📊 Monitoring Commands

### Check Service Status
```bash
# Render status
curl https://status.render.com/api/v2/status.json

# Your service health
curl https://your-api.onrender.com/health
```

### Database Stats
```bash
# Via MongoDB Compass
# Connect → Collections → View stats

# Or via mongosh
mongosh "mongodb+srv://..." --eval "db.stats()"
```

### Check Disk Usage
```bash
# Via Render Shell
df -h
du -sh /app/*
```

---

## 🔐 Security Commands

### Rotate JWT Secret
```bash
# Generate new secret
openssl rand -base64 32

# Update in Render environment
# Note: Will invalidate all existing tokens
```

### Update MongoDB Password
```bash
# 1. In MongoDB Atlas → Database Access
# 2. Edit user → Reset password
# 3. Update MONGODB_URI in Render
```

### Check for Vulnerabilities
```bash
# In each directory
npm audit

# Fix automatically
npm audit fix

# Fix with breaking changes
npm audit fix --force
```

---

## 🗂️ Backup Commands

### Backup MongoDB
```bash
# Using mongodump
mongodump --uri="mongodb+srv://..." --out=./backup

# Or via MongoDB Atlas
# Atlas Dashboard → Backup → Download
```

### Backup Environment Variables
```bash
# Export from Render
# Dashboard → Environment → Copy all

# Save to secure location (NOT git repo)
# .env.production.backup (gitignored)
```

---

## 🧹 Cleanup Commands

### Clear Node Modules
```bash
# In each directory
rm -rf node_modules package-lock.json
npm install
```

### Clear Vercel Cache
```bash
vercel --force
```

### Clear Render Cache
```bash
# Via Dashboard
# Settings → Clear build cache → Deploy
```

---

## 📈 Performance Testing

### Load Test Backend
```bash
# Using Apache Bench
ab -n 1000 -c 10 https://your-api.onrender.com/health

# Using wrk
wrk -t12 -c400 -d30s https://your-api.onrender.com/health
```

### Lighthouse Test Frontend
```bash
# Chrome DevTools
# Lighthouse tab → Generate report

# Or CLI
npm install -g lighthouse
lighthouse https://your-client.vercel.app
```

---

## 🎯 Quick Troubleshooting

### Service Won't Start
```bash
# Check logs first
# Render: Dashboard → Logs
# Vercel: Dashboard → Functions

# Common fixes:
# 1. Verify environment variables
# 2. Check build logs
# 3. Test build locally
```

### Database Connection Issues
```bash
# Test connection
mongosh "your-connection-string"

# Check network access
# MongoDB Atlas → Network Access

# Verify user permissions
# MongoDB Atlas → Database Access
```

### CORS Errors
```bash
# Check backend logs for CORS config
# Verify FRONTEND_URL and ADMIN_URL are set
# Ensure URLs don't have trailing slashes
```

---

## 📱 Mobile Testing

### Test on Device
```bash
# Get your local IP
ifconfig | grep "inet " | grep -v 127.0.0.1

# Update vite config temporarily
# server: { host: '0.0.0.0' }

# Access from phone
# http://YOUR_IP:5173
```

---

## 🔄 Rollback Commands

### Vercel Rollback
```bash
# Via Dashboard
# Deployments → Select previous → Promote to Production

# Or via CLI
vercel rollback [deployment-url]
```

### Render Rollback
```bash
# Via Dashboard
# Deploys → Select previous → Rollback
```

---

## 📋 Common Command Sequences

### Fresh Deployment
```bash
# 1. Prepare
git add .
git commit -m "Deployment configurations"
git push origin main

# 2. Deploy (follow platforms)
# MongoDB → Render → Vercel (Client) → Vercel (Admin)

# 3. Test
curl https://your-api.onrender.com/health
# Open client and admin URLs in browser

# 4. Seed
# Via Render Shell: npm run seed
```

### Update After Changes
```bash
# Local changes
git add .
git commit -m "Your changes"
git push origin main

# Automatic deployments triggered
# Wait 5-10 minutes
# Test changes
```

### Troubleshooting Flow
```bash
# 1. Check logs
# Render/Vercel dashboards

# 2. Test endpoints
curl https://your-api.onrender.com/health

# 3. Verify environment
# Check all variables are set

# 4. Test locally
npm run dev  # in each directory
```

---

**Created by Aayush Vaghela (@AAYUSH412)**
**For: Face Recognition Attendance System**
**Version: 1.0.0**
