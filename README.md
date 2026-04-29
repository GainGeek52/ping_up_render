# 🏓 Render Pinger

Keeps your Render free-tier backend alive by pinging it every 14 minutes via Vercel Cron Jobs.

## Project Structure

```
render-pinger/
├── api/
│   ├── ping.js       ← Cron job hits this route (pings Render)
│   └── status.js     ← Live status check for the dashboard
├── public/
│   └── index.html    ← Status dashboard UI
├── vercel.json       ← Cron schedule config
└── package.json
```

## 🚀 Deploy to Vercel (3 steps)

### Step 1 — Push to GitHub
Create a new GitHub repo and push this project:
```bash
git init
git add .
git commit -m "init: render pinger"
git remote add origin https://github.com/YOUR_USERNAME/render-pinger.git
git push -u origin main
```

### Step 2 — Import on Vercel
1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Import Git Repository"**
3. Select your `render-pinger` repo
4. Click **Deploy** — no env vars needed!

### Step 3 — Verify Cron is Active
1. In your Vercel dashboard → your project → **Settings → Cron Jobs**
2. You should see `*/14 * * * *` listed and active
3. Visit your deployed URL to see the live status dashboard

## How It Works

```
Vercel Cron (every 14 min)
        │
        ▼
  GET /api/ping  ──────────► https://agentic-product-backend.onrender.com/
        │                            (stays warm, no cold starts!)
        ▼
   Logs result

Dashboard (/api/status) — live ping on demand
```

## Endpoints

| Route | Description |
|-------|-------------|
| `/` | Status dashboard |
| `/api/ping` | Called by cron job every 14 min |
| `/api/status` | Live status check (used by dashboard) |

## Notes
- Render spins down after **15 minutes** of inactivity — we ping every **14 minutes** to stay safe
- Vercel Hobby plan supports cron jobs with a minimum interval of 1 minute ✓
- No database or environment variables needed
