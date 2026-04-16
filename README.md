# Making the Case for Outcomes-Focused, AI-Enabled Improvement

A React-based interactive piece by Outcomes Matter Consulting.

## Deploying to Vercel

### Option A — Drag and drop (easiest, ~2 minutes)
1. Go to https://vercel.com/new
2. Sign in (GitHub, GitLab, or email)
3. Click "Browse" or drag this entire folder onto the page
4. Vercel auto-detects Vite — click "Deploy"
5. Done. You get a URL like `omc-report-xyz.vercel.app`

### Option B — Vercel CLI (slightly more control)
```bash
npm install -g vercel
cd omc-report
vercel
```
Follow the prompts. First deploy takes ~1 minute.

### Option C — Connect to GitHub (best for ongoing edits)
1. Push this folder to a new GitHub repo
2. Go to https://vercel.com/new
3. Import the repo
4. Vercel auto-deploys on every push

## Custom domain
Once deployed, in Vercel dashboard:
- Settings → Domains → Add → e.g. `report.outcomesmatter.ai`
- Vercel gives you DNS records to add wherever your domain is hosted

## Local preview
```bash
npm install
npm run dev
```
Open http://localhost:5173
