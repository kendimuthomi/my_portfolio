# Deploy Kendi.dev

Run the supplied container on a Node-capable host with a persistent PostgreSQL database and HTTPS termination. Express serves both the frontend and API from one origin.

## Provision and release

1. Create a PostgreSQL database and credentials. Use TLS for remote database connections and configure backups for the database, including uploaded images and résumés.
2. Build the container with `docker build -t kendi-dev .`. On a non-container host, run `npm ci`, `npm run db:generate` and `npm run build` as build steps.
3. Configure runtime secrets with `DATABASE_URL` and `PUBLIC_ORIGIN` (the exact HTTPS browser origin, with no trailing slash). Use `PORT` if your platform assigns one. Outside Docker also set `NODE_ENV=production`.
4. Run `npm run db:migrate` as a release job against the production database. For a new database run `npm run db:seed`, followed by `npm run admin:create` with one-time credentials provided by the platform’s secret manager. Remove those bootstrap credentials after the job.
5. Start the container or run `npm start`. Route traffic through HTTPS. If exactly one trusted proxy sits in front of the app and overwrites incoming forwarding headers, set `TRUST_PROXY=1`. Configure the proxy to permit an 8 MB file plus multipart overhead.
6. Check `/api/content` for a successful response. Visit the public site and sign in at `/admin`. Verify the production cookie is Secure and HttpOnly. Publish a test entry with an approved image or PDF, send a test enquiry, and remove the test records from the dashboard.

## Operations

Deploy one application replica with the built-in per-process rate limiter. For multiple replicas, use a shared rate-limit store or centralized gateway enforcement. Set a retention schedule for enquiries using the admin inbox or a scheduled database maintenance job. Rotate the administrator password via `npm run admin:create`. Restrict database access to the app and release job.

Uploads are limited to 8 MB each and stored in PostgreSQL. Account for them in capacity planning and backup retention. Published assets are accessible by their public media URL while at least one published entry or profile field references them. The asset types are JPEG, PNG, WebP, AVIF and PDF. PDFs are served as attachments. Enquiries are reviewed in the dashboard.

For rollback, redeploy the last working image. Treat database changes separately and use a backup or a compatible forward migration if a schema change must be reversed.
