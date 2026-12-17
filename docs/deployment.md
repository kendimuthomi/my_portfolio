# Deploy Kendi.dev

## Vercel with hosted PostgreSQL

The repository includes a Vercel function in `api/index.mjs`. Vercel serves the Vite build from `dist`, forwards `/api/*` to Express, and serves `index.html` for frontend routes. Prisma Client is generated during the Vercel build.

1. In your Vercel project, open Storage and connect a Neon PostgreSQL database from the Marketplace. Choose a region near your Vercel function. Keep production and preview databases separate.
2. Under Settings → Environment Variables, set `DATABASE_URL` to the hosted database's pooled PostgreSQL URL with TLS enabled. Set `PUBLIC_ORIGIN` to the exact production HTTPS origin, such as `https://your-project.vercel.app`, with no trailing slash. Set `ENABLE_ASSISTANT=true` only if you want the portfolio assistant. Database credentials are server variables and must never use a `VITE_` prefix.
3. Initialize the hosted database from your computer using its direct PostgreSQL connection URL. In a fresh PowerShell terminal in the project folder, run the commands below. Enter the URL at the prompt. It is kept in this terminal's environment and does not replace the local `.env` file.

   ```powershell
   $connection = Read-Host 'Hosted database direct connection URL' -AsSecureString
   $env:DATABASE_URL = [System.Net.NetworkCredential]::new('', $connection).Password
   npm run db:generate
   npm run db:migrate
   npm run db:seed
   ```

   Check each command succeeds before proceeding. Seed adds missing starter records and preserves existing records. To transfer edited local content and uploaded media instead, restore a PostgreSQL backup into the hosted database.

4. Create your production administrator in that same terminal.

   ```powershell
   $env:ADMIN_EMAIL = Read-Host 'Admin email'
   $password = Read-Host 'Admin password (at least 14 characters)' -AsSecureString
   $env:ADMIN_PASSWORD = [System.Net.NetworkCredential]::new('', $password).Password
   npm run admin:create
   Remove-Item Env:ADMIN_PASSWORD, Env:ADMIN_EMAIL, Env:DATABASE_URL
   Remove-Variable password, connection
   ```

   Close this terminal when finished. Future schema changes require `npm run db:migrate` against the hosted database before deploying code that depends on them.

5. Commit and push the deployment files, then redeploy on Vercel. Keep the project root at this repository's root. The checked-in `vercel.json` sets the build command and `dist` output directory.
6. Open `https://your-project.vercel.app/api/content` and confirm it returns JSON. Check About directly, reload it, then sign in at `/admin` and submit a contact enquiry. When adding a custom domain, update `PUBLIC_ORIGIN` and redeploy so forms accept that origin.

Vercel does not start `npm run dev:api` or the local PostgreSQL process. The function imports Express directly and connects to the hosted database on demand. Uploaded media remains in PostgreSQL.

The existing upload control permits 8 MB locally. Standard Vercel Functions have a 4.5 MB request/response limit, so keep uploads comfortably below that limit, including multipart overhead. Larger media needs a separate object storage upload flow. Rate limiting currently lives in each function instance and is not a shared production-wide limit.

References: [Vercel Marketplace storage](https://vercel.com/docs/marketplace-storage), [Vercel Function limits](https://vercel.com/docs/functions/limitations), [Prisma deployment](https://www.prisma.io/docs/guides/deployment/vercel).

## Container or Node host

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
