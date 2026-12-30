# SaaSFlow Revamped

Next.js (App Router) + TypeScript + Tailwind CSS web application for **SaaSFlow** (n8n Workflow Automation Studio), featuring a warm editorial design system (`#f2ede4`, `#e7dfd0`, `#1a1a16`, `#b8752f`), interactive workflow showcases, live-tool blueprints, and lead persistence.

## Setup

1. Install dependencies cleanly from the lockfile:
   ```bash
   npm ci
   ```
2. Copy environment variables:
   ```bash
   cp .env.example .env.local
   ```
3. Run development server:
   ```bash
   npm run dev
   ```
4. Build and run production server:
   ```bash
   npm run build
   npm run start
   ```

## Deployment (VPS)

The site runs on the VPS in `/opt/saasflow-web`, as Docker Compose project and container `saasflow-web` (`127.0.0.1:3300` → 3000, 512 MB memory limit). Caddy serves it at `https://saasflow.duckdns.org/`.

First time only: copy `deploy/.env.example` to `deploy/.env` on the server and fill it in.

To update:
1. Upload the code to `/opt/saasflow-web`, without `node_modules`, `.next`, `.git`, `docs`, `/data` and `.env`. With Windows tar, list the files explicitly: `--exclude=./data` also drops `src/data`.
2. Build and restart (the script waits for `/api/health`):
   ```bash
   cd /opt/saasflow-web/deploy && bash deploy.sh
   ```

**Never run `docker compose down -v`:** it deletes the saved leads.

Launch notes and rollback: `docs/decisions/2026-12-30-saasflow-web-launch.md` in the workspace root.

## Environment Variables

Server, in `deploy/.env` (see `deploy/.env.example`):
- `SITE_URL`: Public URL. Built into the metadata, `robots.txt` and `sitemap.xml`, so redeploy after changing it.
- `WEB_PORT`: Local port on the server (default `3300`).
- `CONTACT_WEBHOOK_URL`: n8n webhook for leads. The path is private: keep it only in `/opt/saasflow-web/deploy/.env`.

Local development, in `.env.local` (see `.env.example`):
- `NEXT_PUBLIC_SITE_URL`: Same role as `SITE_URL` (defaults to `http://localhost:3000`).
- `CONTACT_WEBHOOK_URL`: Optional. When empty, leads are only saved.
- `LEADS_STORE_PATH`: Optional lead file path (defaults to `./data/leads.jsonl`). Docker Compose sets it to `/app/data/leads.jsonl`.

## Leads

Every submission to `/api/contact-sales` (from `/contact-sales` and `/login`):
1. Is checked: valid email, at most 16 KB, at most 5 requests per visitor and 60 in total per 10 minutes.
2. Is saved to `leads.jsonl` and to the `pending/` folder next to it. On the server both are in the Docker volume `saasflow-web_leads`, mounted at `/app/data`.
3. Is posted to the n8n workflow `s9Qw2cK4vB7nXa1P` "Contact Lead (SaaSFlow site)", which sends a Telegram message to the admin chat. The `pending/` copy is removed only when n8n confirms delivery. Undelivered leads are retried every minute.

Workflow source: `deploy/n8n-contact-lead.template.json` (the webhook path and chat ID are placeholders).
