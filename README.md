# Akash Inspire Living - High-Conversion Website

Startup-grade, mobile-first Next.js platform for:
- Construction (residential + commercial)
- Interior design & turnkey execution
- Real estate listings (plots, villas, resale, development)

Built with lead generation and conversion as primary goal.

## Tech Stack
- Frontend: Next.js 14 (App Router), React, TypeScript
- Backend: Next.js API routes (Node runtime)
- Database: MongoDB (with in-memory fallback if DB is not configured)
- Auth: NextAuth (credentials + optional Google OAuth), role-based access
- CRM: Google Sheets webhook + HubSpot + Zoho lead sync
- Media: Cloudinary signed uploads + S3 presigned uploads
- Email notifications: Nodemailer (SMTP)
- Hosting: Vercel-ready

## Features Implemented
- High-conversion homepage with trust stats, testimonials, strong CTAs
- Separate service pages:
  - `/services/construction`
  - `/services/interiors`
  - `/services/real-estate`
- Property listings with filters (location, type, max price)
- Portfolio page in case-study format (Problem -> Solution -> Outcome)
- Lead system:
  - Quote form
  - Site visit form
  - Sticky mobile Call/WhatsApp CTAs
  - Backend lead storage + optional email alerts
  - CRM sync to Google Sheets, HubSpot, and Zoho (when configured)
- About authority page
- SEO blog + dynamic blog detail pages
- Role-based admin dashboard (`/admin`):
  - Roles: `viewer`, `editor`, `admin`, `superadmin`
  - View lead and business stats
  - Add properties/projects/blog via JSON payload forms (editor+)
- Media upload center in admin:
  - Cloudinary signed direct upload
  - S3 presigned PUT upload
- SEO essentials:
  - Metadata
  - `robots.txt`
  - `sitemap.xml`
  - Local business + real estate schema snippets

## Local Setup
1. Install dependencies:
```bash
npm install
```

2. Create local env:
```bash
cp .env.example .env.local
```

3. Set required variables in `.env.local`:
```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=replace_with_long_random_secret
AUTH_SECRET=replace_with_long_random_secret
MONGODB_URI=mongodb://127.0.0.1:27017/akash_inspire

AUTH_ADMIN_EMAIL=admin@example.com
AUTH_ADMIN_PASSWORD=change_this_password

NEXT_PUBLIC_PHONE=+919347114994
NEXT_PUBLIC_WHATSAPP=+919347114994
NEXT_PUBLIC_GOOGLE_MAPS_EMBED=https://www.google.com/maps/embed?pb=...
```

4. Start dev server:
```bash
npm run dev
```

If localhost breaks after abrupt restarts, run a clean start:
```bash
npm run dev:clean
```

Single-command route health check:
```bash
npm run status
```

5. Open:
- Website: `http://localhost:3000`
- Login: `http://localhost:3000/login`
- Admin: `http://localhost:3000/admin`

## Role Mapping Options
Use any one of the following:
- Fallback credentials: `AUTH_ADMIN_EMAIL` + `AUTH_ADMIN_PASSWORD`
- Shared password + email-role maps:
  - `AUTH_SHARED_PASSWORD`
  - `AUTH_SUPERADMIN_EMAILS`
  - `AUTH_ADMIN_EMAILS`
  - `AUTH_EDITOR_EMAILS`
  - `AUTH_VIEWER_EMAILS`
- Optional Google OAuth:
  - `GOOGLE_CLIENT_ID`
  - `GOOGLE_CLIENT_SECRET`
  - `NEXT_PUBLIC_ENABLE_GOOGLE_LOGIN=true`

## Create Database Admin User (recommended)
```bash
ADMIN_EMAIL=admin@example.com ADMIN_PASSWORD=StrongPassword123 ADMIN_ROLE=superadmin npm run create-admin
```

## CRM Integration Setup
### Google Sheets
- Set `GOOGLE_SHEETS_WEBHOOK_URL` to your Apps Script or webhook endpoint.
- Lead payload is posted as JSON on every lead submission.

### HubSpot
- Set `HUBSPOT_ACCESS_TOKEN` (private app token).
- Leads are created in HubSpot Contacts API.

### Zoho CRM
- Set `ZOHO_ACCESS_TOKEN`.
- Optional: set `ZOHO_API_DOMAIN` (default `https://www.zohoapis.in`).
- Leads are pushed to Zoho Leads module.

## Media Upload Pipeline Setup
### Cloudinary
Set:
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- Optional: `CLOUDINARY_FOLDER`

### Amazon S3
Set:
- `AWS_REGION`
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_S3_BUCKET`
- Optional: `AWS_S3_PUBLIC_BASE_URL`

## MongoDB Notes
- If `MONGODB_URI` is not set, app runs in **in-memory mode** with seed defaults.
- In-memory mode is good for demos but not persistent after restart.

## Optional Seed (MongoDB)
```bash
npm run seed
```

## API Summary
- `POST /api/leads` -> create lead + CRM sync + email notification
- `GET /api/leads` -> role-protected lead list (`viewer+`)
- `GET /api/properties` -> filtered listings
- `POST /api/properties` -> create property (`editor+`)
- `PUT/DELETE /api/properties/[id]` -> update/delete (`editor+`/`admin+`)
- `GET /api/projects` / `POST /api/projects`
- `PUT/DELETE /api/projects/[id]`
- `GET /api/blog` / `POST /api/blog`
- `PUT/DELETE /api/blog/[id]`
- `GET /api/admin/stats` -> admin dashboard stats (`viewer+`)
- `POST /api/upload/cloudinary-sign` -> signed upload params (`editor+`)
- `POST /api/upload/s3-presign` -> presigned S3 URL (`editor+`)

## Deploy to Vercel
1. Push repo to GitHub.
2. Import project in Vercel.
3. Add all env vars from `.env.example` to Vercel project settings.
4. Deploy.
5. Set `NEXT_PUBLIC_SITE_URL` and `NEXTAUTH_URL` to your production domain.

## Scale Plan (Next Steps)
1. Move admin JSON forms to structured CRUD forms with validation and media picker integration.
2. Add audit logs for role actions and lead lifecycle states.
3. Add CRM bidirectional sync and webhook receiver endpoints.
4. Add WhatsApp Business API automation for lead assignment and follow-ups.
5. Add GA4 + Meta Pixel conversion events and source attribution dashboard.
