# Kendi.dev

**Rooted in Africa. Engineered for the world.**

Jackline Muthomi’s full-stack portfolio, case studies, technical guides and architecture explorer. The design pairs midnight indigo and warm ivory with copper accents and an animated contour study. It uses Cormorant Garamond, Manrope and IBM Plex Mono. The artwork is an abstract illustration informed by [UNESCO’s Mount Kenya maps](https://whc.unesco.org/en/list/800/maps/). [Meru Museum](https://nmk.go.ke/meru-museum/) and the [Smithsonian’s Meru collection](https://www.si.edu/object/archives/sova-eepa-1985-014?edan_fq%5B0%5D=culture%3A%22Meru+%28African+people%29%22) provide cultural reference. The supplied kitenge print informs the palette and geometric details across the public site and admin dashboard.

## Run locally

Use Node.js 22.12 or later and a running PostgreSQL database. The included Compose file can start PostgreSQL 17 bound to loopback.

1. Run `npm ci`.
2. Copy `.env.example` to `.env`. Set `DATABASE_URL` to your database. To use Compose, set `POSTGRES_PASSWORD` in `.env`, use the same password (URL-encoded) in `DATABASE_URL`, and run `docker compose up -d --wait db`.
3. Run `npm run db:generate`, `npm run db:migrate`, and `npm run db:seed`. Seed inserts missing starter records. It preserves edits to existing entries.
4. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in the local environment or `.env`, then run `npm run admin:create`. Use a password of at least 14 characters. Remove both bootstrap values from the environment after setup. Rerunning the command for the same email rotates its password and revokes sessions.
5. Run `npm run dev:api` and `npm run dev` in separate terminals. Open [the portfolio](http://localhost:5173) or [the dashboard](http://localhost:5173/admin). If Vite uses a different origin, set `PUBLIC_ORIGIN` to the exact browser origin and restart Express.

In the dashboard, upload assets before selecting them in an entry or the site profile. Image uploads require alternative text. Create résumé entries using PDF uploads. Use the Published checkbox to control visibility. Contact messages arrive in Enquiries and can be marked read or deleted. Email links open your mail client. Daily analytics count page views by path and contain no IP addresses, visitor identifiers or cookies. The rate limiter uses IP addresses in process memory.

The optional assistant is disabled by default. Set `ENABLE_ASSISTANT=true` and restart the API to enable it. It retrieves answers from published content and links to its sources. It uses keyword matching and needs no model service or API key.

## Architecture

- **React, TypeScript and Vite** render public routes. The admin dashboard, legacy guides and optional assistant load in separate bundles.
- **Express** provides same-origin JSON endpoints, multipart uploads and media delivery. Zod validates request data. Admin writes require a live server-side session and a matching request origin. Passwords use salted scrypt. Sessions use opaque tokens with only their digests stored in PostgreSQL.
- **Prisma and PostgreSQL** store editable entries, profile data, image/PDF bytes, enquiries, sessions and aggregate views. Draft entries and their exclusively attached assets require an admin session. Media reference updates and deletion share a transaction lock.
- **Deployment** serves the compiled frontend and API from one Express process. A Dockerfile and Prisma migration are included. See [deployment instructions](docs/deployment.md).

## Verification

```text
npm run lint
npm run build
npm test
```

For the real database test, provision a dedicated database, apply the migrations with its URL as `DATABASE_URL`, then set `TEST_DATABASE_URL` to the same URL and run `npm run test:integration`. This creates and removes test records and exercises authenticated publishing, image and PDF access, contact storage, analytics and logout.

## Content checklist

- [x] Kitenge print reference for the site palette and motifs.
- [x] Caterpillar photograph for the About page.
- [ ] Confirmed roles, dates, organisations and responsibilities for the experience section.
- [ ] School management, healthcare and DAU case studies with your role, approved screenshots, stack, process, architecture, outcomes and any public links. These entries start as drafts.
- [ ] Role-specific résumé PDFs and their public labels.
- [ ] Review the existing profile, education, availability, project links and skills imported from the repository.
- [ ] Confirm production hostname, PostgreSQL host and deployment provider before launch.
