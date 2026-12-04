# IYWAN Platform

International Women and Youth in Aquaculture Network — institutional website and content management platform.

**Stack:** Next.js 15 (App Router, TypeScript, Tailwind CSS) + Express/TypeScript API + PostgreSQL + Prisma.

## Quick start (development)

```bash
# 1. Start PostgreSQL (Docker)
docker compose up -d postgres

# 2. Backend
cd backend
cp .env.example .env   # if not present; adjust DATABASE_URL port if needed
npm install
npx prisma migrate dev
npx prisma generate
npm run seed           # seeds content + admin user
npm run dev            # API on :4000

# 3. Frontend (new terminal)
cd frontend
cp .env.example .env.local
npm install
npm run dev            # site on :3100
```

Admin dashboard: http://localhost:3100/admin
Seeded login: `admin@iywan.org` / `Iyw@n2026!` (change immediately)

## Project structure

```
iywan-platform/
├── frontend/          # Next.js public site + /admin CMS
│   ├── app/(site)/    # public pages (home, about, networks, team, ...)
│   ├── app/admin/     # admin login + (panel) dashboard
│   └── components/    # design system + admin components
├── backend/           # Express API
│   ├── prisma/        # schema, migrations, seed
│   └── src/modules/   # route modules (pages, team, events, media, ...)
├── docker-compose.yml # postgres service
└── .env.example
```

## Key features

- **Public site:** Home, About, Networks (4 countries), Team, Partnerships, Events, Impact, Contact, IYWAN Connect (4 digital solutions), legal pages, CMS catch-all `[slug]` pages, 404.
- **Admin (`/admin`):** dashboard stats, pages, media library (upload/edit/delete), team, countries, events, partnerships, impact indicators, enquiries (status/notes), navigation menus (incl. dropdowns), theme & branding (colours, fonts, dark mode, presets, activate), users & roles, audit log.
- **API:** JWT auth, role guards, Zod validation, rate limiting, helmet, multer uploads (5MB image limit), audit logging.
- **DB:** UUID PKs, FKs, enums, soft deletes on pages/team, seeded with IYWAN Master Content V4.0.

## Environment variables

See `.env.example`. Important:
- `DATABASE_URL` — PostgreSQL connection
- `JWT_SECRET` — change in production
- `CLIENT_ORIGIN` — frontend origin for CORS (e.g. `http://localhost:3100`)
- `NEXT_PUBLIC_API_URL` — browser-facing API URL
- `UPLOAD_DIR` — local media storage (swap for S3/Cloudinary in production)

## Production notes

- Run `npx prisma migrate deploy` then `npm run seed` (seed is idempotent) on first deploy.
- Serve `/uploads` statically or move to object storage; update `mediaUrl()` in `frontend/lib/api.ts` if the CDN host changes.
- Set `NODE_ENV=production`, strong `JWT_SECRET`, and restrict `CLIENT_ORIGIN`.
- Email notifications for enquiries are not yet wired — the enquiry pipeline stores messages in PostgreSQL and surfaces them in `/admin/enquiries`. Configure SMTP and hook into `backend/src/modules/enquiries.ts` when ready.
- IYWAN Connect solutions (Market, Global Trade, Pro, Enterprise) are presented as the digital ecosystem; individual product apps are not part of this codebase.
