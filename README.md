# Drone Portfolio — Monorepo

**Aerial videography portfolio** — a modern web showcase for drone pilots, reel highlights, services, and contact. This repository is a **monorepo** that separates the public-facing site from the API and future server-side features.

## Repository layout

| Package | Path | Description |
|--------|------|-------------|
| **Frontend** | [`frontend/`](./frontend) | React + Vite + TypeScript + Tailwind CSS + shadcn/ui — marketing pages, portfolio sections, and contact UI. |
| **Backend** | [`backend/`](./backend) | Node.js + TypeScript API — health checks and a place to grow (contact forms, CMS hooks, uploads). |

## Prerequisites

- Node.js 20+ (or Bun for the frontend if you prefer)
- npm 9+ (for npm workspaces at the repo root)

## Quick start

From the repository root:

```bash
npm install
```

**Frontend** (dev server):

```bash
npm run dev
```

**Backend** (API dev server):

```bash
npm run dev:backend
```

Build the frontend for production:

```bash
npm run build
```

## Environment

- Root **`.env`** is gitignored. Use it to store **GitHub personal access tokens** for pushing to this repo (never commit secrets).
- Add backend-specific variables (e.g. database URL, API keys) under `backend/` when you wire services.

## Publishing (first push)

After `GITHUB_TOKEN` is set in `.env` (classic PAT with `repo` scope, or fine-grained access to this repository):

```bash
git branch -M main
git remote add origin https://github.com/haroun97/drone-portfolio.git   # skip if already added
set -a && source .env && set +a
git push -u "https://x-access-token:${GITHUB_TOKEN}@github.com/haroun97/drone-portfolio.git" main
```

On GitHub: **Settings → General** for the repository to set the short **Description** (for example: *Aerial videography portfolio — React site + Node API, monorepo*). The long-form overview lives in this README.

## License

Private / all rights reserved unless you add a public license file.
