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

## License

Private / all rights reserved unless you add a public license file.
