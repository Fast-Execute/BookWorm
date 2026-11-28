# BookWorm Web

BookWorm's browser client is being migrated to a lightweight web stack:

- HTML — page structure and accessible UI
- CSS (style.css) — responsive visual design
- JavaScript (app.js) — the browser-to-database bridge only
- SQL — application database schema, Row Level Security, admin authorization, and storage policies in the sql directory

The frontend does not use Flutter for the web client.

## Database

The SQL migrations in the sql directory are designed for Supabase/PostgreSQL:

1. 001_bookworm_schema.sql — books and reading progress
2. 002_bookworm_storage.sql — private PDF storage
3. 003_bookworm_admin.sql — administrator authorization and protected writes

## Configuration

The browser client expects a public Supabase URL and publishable/anonymous key through deployment configuration. Never expose a Supabase service-role key in browser code.

The seven-tap b. gesture remains a product requirement, but it is not treated as a security mechanism. Real administrator authorization is enforced by the database/authentication layer.
