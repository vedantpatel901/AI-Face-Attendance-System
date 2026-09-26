# Deployment Guide

Three pieces deploy separately:

| Piece | Folder | Host | URL it gets |
|---|---|---|---|
| Backend API | `server/` | Render | `https://<api>.onrender.com` |
| Student app | `client/` | Vercel | `https://<client>.vercel.app` |
| Admin panel | `admin/` | Vercel | `https://<admin>.vercel.app` |

Deploy **the backend first** — both frontends need its URL at build time.

---

## 1. Run it locally

```bash
# Backend
cd server && npm install && npm run dev      # http://localhost:4000

# Student app (new terminal)
cd client && npm install && npm run dev      # http://localhost:5173

# Admin panel (new terminal)
cd admin && npm install && npm run dev       # http://localhost:5174
```

Env files are already in place (`server/.env.local`, `client/.env.local`,
`admin/.env.local`). They are gitignored — never commit them. Templates for a
fresh machine live in `.env.example` next to each one.

### Seed the database

```bash
cd server && npm run seed
```

This **deletes everything** in the target database first, then creates 8
departments, 118 users, 25 events and ~2,600 attendance records. It prompts for
confirmation; pass `--yes` to skip the prompt in a script.

Demo logins (passwords come from the `SEED_*_PASSWORD` variables in
`server/.env.local`):

| Role | Email |
|---|---|
| admin | `admin@college.edu` |
| faculty | `faculty@college.edu` |
| student | `student@college.edu` |

---

## 2. Backend → Render

**New → Web Service**, connect the repo, then:

| Setting | Value |
|---|---|
| Root Directory | `server` |
| Runtime | Node |
| Build Command | `npm ci` |
| Start Command | `npm start` |
| Health Check Path | `/health` |
| Instance Type | Free (spins down when idle — first request takes ~50s) |

Then add these under **Environment**. Do not set `PORT` — Render supplies it.

| Key | Value |
|---|---|
| `NODE_ENV` | `production` |
| `MONGODB_URI` | the Atlas connection string, **including `/face_recognition_db` before the `?`** |
| `JWT_SECRET` | 48+ random chars: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `IMAGEKIT_PUBLIC_KEY` | from ImageKit → Developer Options → API Keys |
| `IMAGEKIT_PRIVATE_KEY` | same page |
| `IMAGEKIT_URL_ENDPOINT` | e.g. `https://ik.imagekit.io/xxxxxxxx` |
| `FRONTEND_URL` | the client's Vercel URL — fill in after step 3, no trailing slash |
| `ADMIN_URL` | the admin's Vercel URL — fill in after step 3, no trailing slash |

`server/render.yaml` describes all of this if you prefer **New → Blueprint**.

**MongoDB Atlas:** under Network Access, add `0.0.0.0/0`. Render's free tier has
no static outbound IP, so anything narrower will block the connection.

Verify: `curl https://<api>.onrender.com/health` → `"database":"connected"`.

---

## 3. Frontends → Vercel

Two separate Vercel projects from the same repo.

**Client project**

| Setting | Value |
|---|---|
| Root Directory | `client` |
| Framework Preset | Vite |
| Environment Variable | `VITE_API_URL` = `https://<api>.onrender.com` |

**Admin project**

| Setting | Value |
|---|---|
| Root Directory | `admin` |
| Framework Preset | Vite |
| Environment Variable | `VITE_API_URL` = `https://<api>.onrender.com` |

`VITE_API_URL` is baked in at build time. Changing it later requires a
**redeploy**, not just a restart.

Set the variable for all three environments (Production, Preview, Development).
No trailing slash, and no `/api` suffix — the code appends that itself.

---

## 4. Close the loop

Go back to Render and set `FRONTEND_URL` and `ADMIN_URL` to the two Vercel URLs,
then let it redeploy. Until you do, the browser will block every API call with a
CORS error.

Vercel preview deployments (`*.vercel.app`) are allowed automatically.

---

## Checklist

- [ ] Atlas Network Access allows `0.0.0.0/0`
- [ ] `MONGODB_URI` ends with `/face_recognition_db?...`
- [ ] `JWT_SECRET` is freshly generated, not copied from the local file
- [ ] `/health` reports `"database":"connected"`
- [ ] `VITE_API_URL` set on both Vercel projects, no trailing slash
- [ ] `FRONTEND_URL` and `ADMIN_URL` set on Render after Vercel is live
- [ ] `npm run seed` run once against the production database
- [ ] Demo passwords changed from the local development values

## Troubleshooting

**CORS error in the browser console** — `FRONTEND_URL`/`ADMIN_URL` on Render
don't exactly match the Vercel origin. Check for a trailing slash.

**Frontend still calls `localhost:4000`** — `VITE_API_URL` was missing when the
bundle was built. Set it, then redeploy.

**First request takes ~50 seconds** — Render free tier cold start. Expected.

**Login fails for every user** — `JWT_SECRET` changed after the tokens were
issued, or the seed never ran against this database.

**Empty dashboard** — the API is reachable but the database was never seeded, or
`MONGODB_URI` is missing the database name and is pointing at `test`.
