# 🐺 QA Wolfe — 14-Day TypeScript & Playwright Training Plan

An interactive web app for learning TypeScript and Playwright from scratch,
with a full Lido test suite capstone. Built for QA Wolfe candidates.

## What's inside

- **Days 1–7** — TypeScript foundations (variables → functions → classes → async/await → modules)
- **Days 8–13** — Playwright (setup → assertions → POM → fixtures → drag & drop → CI)
- **Day 14** — Lido capstone: 25+ tests covering file creation, sorting, sheets, deletion, and drag & drop

Each day has:
- A progressive lesson where each step builds on the last
- Time-estimated task checklist
- 3 code challenges with hints and solutions
- 5-question quiz with instant feedback
- Progress saved to your browser automatically

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Share with your team

### Option 1 — GitHub Pages (free, easiest)

1. Push this repo to GitHub
2. Go to **Settings → Pages → Source → GitHub Actions**
3. Add this file as `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 18
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - uses: actions/deploy-pages@v4
        id: deployment
```

4. Push → your app is live at `https://yourusername.github.io/qa-wolfe-training/`

### Option 2 — Netlify (drag and drop)

```bash
npm run build
```
Then drag the `dist/` folder to netlify.com/drop — instant live URL.

### Option 3 — Vercel

```bash
npx vercel
```

## Tech stack

- React 18
- Vite
- Vanilla CSS (no UI library dependencies)
- localStorage for progress persistence
# TypeScipt-PlayWright
# TS-Playwright-Prac
