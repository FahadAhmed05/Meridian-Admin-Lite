# Meridian Admin Lite — free analytics dashboard starter

A free, MIT-licensed analytics dashboard starter: Next.js 16, React 19,
TypeScript, Tailwind CSS v4, Recharts charts, sortable data tables, and
dark + light mode. Runs entirely in the browser on deterministic demo
data — no backend needed.

**▶ Live demo of the full version:** https://meridian-admin-demo.netlify.app/

Switch workspaces in the topbar — every page re-reads its data per tenant.
That multi-tenant foundation is what the full version adds.

## What's in Lite

- **Analytics dashboard (`/`)** — revenue area chart, traffic donut,
  sales-by-channel bar chart, top products, recent orders table
- **Data tables** — search, filter, sort, pagination, row actions
- **Dark + light mode**, fully responsive, collapsible sidebar, mobile drawer
- **Notifications dropdown** (demo) and a demo account chip in the topbar

## What's NOT in Lite (full version only)

- No tenant switcher and no multi-tenant datasets — Lite is
  single-tenant by design
- No E-commerce or SaaS / CRM dashboards
- No dedicated Orders / Products / Customers / Users pages
- No user management with roles, no pricing page, no settings page
- No auth pages, no ⌘K command palette
- No `ARCHITECTURE.md` multi-tenancy guide, no AI-agent rules pack

## The full version

If Lite feels right, the full version adds everything above — the
multi-tenant foundation (workspace switcher, roles, per-tenant data
separation, documented Prisma + PostgreSQL wiring), all three
dashboards, user management, auth pages, and the ⌘K palette.

> **Full version:** Meridian Admin — Standard **$79** (one project),
> Pro **$149** (up to 5 projects + AI-agent rules pack + priority
> support).
>
> **Buy it here:** https://meridian-admin.gumroad.com/l/meridian-admin
>
> ⚠️ **PLACEHOLDER LINK — the Gumroad listing is not live yet.** This
> URL will be replaced with the real listing URL when it is published.
> Until then, this Lite is fully usable on its own under MIT.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

Requires Node.js 20.9 or newer. No accounts, API keys or `.env` file
needed — `npm install && npm run dev` and it runs.

Deploy anywhere Next.js runs — Netlify (Git-connected deploy), Vercel,
or your own server. `netlify.toml` is included (build: `npm run build`,
publish: `.next`).

## Stack

Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS
v4 · Recharts · lucide-react · next-themes.

## Licence

MIT — see `LICENSE`. Use it in any project, commercial or personal.
All demo people, companies and figures are fictional.
