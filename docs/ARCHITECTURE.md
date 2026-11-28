# BookWorm Architecture

## Product layers

### Web client

The primary browser experience uses HTML for structure, CSS for presentation and responsive design, and JavaScript only as the browser integration layer for Supabase.

The web client provides library browsing, search, reading-progress entry points, and administrator workflows.

### Database and cloud

Supabase/PostgreSQL provides the SQL database, authentication, Row Level Security, and private PDF storage.

### SQL source of truth

The sql directory contains the database migrations and security policies. Database permissions must remain enforced server-side; frontend controls are never considered security boundaries.

### Reward system

The reward system is intended to connect verified rewarded-ad completions to eligible digital-book rewards. Advertising-provider compliance and explicit user consent are required before production launch.

## Repository organization

- web/ — primary HTML/CSS browser client
- sql/ — database schemas, security policies, and queries
- flutter_app/ — legacy/mobile client retained during migration
- python/ — Python utilities and backend-oriented experiments
- javascript/ — JavaScript/TypeScript experiments
- java/ — Java examples
- cpp/ — C/C++ examples
- docs/ — project documentation

## Admin entrance

The product design preserves the seven-tap b. logo gesture. It should only reveal the admin interface; actual authorization is enforced by Supabase Auth and the admin_users database allowlist.
