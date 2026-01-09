Add this snippet to your backend's startup (e.g., in `src/server.ts` or right before `app.listen`) to perform a quick DB permission check and provide a friendly error when permissions are insufficient.

Example (TypeScript):

import { query } from './config/database.config';

async function checkDbPermissions() {
  try {
    // Simple read to check table access
    await query('SELECT 1 FROM users LIMIT 1');
    console.log('✅ Database permission check passed.');
  } catch (err: any) {
    if (err.code === '42501') {
      console.error('\n\nERROR: Database permissions problem detected.\nYour DB user does not have SELECT access to the `users` table (Postgres error 42501).\nActions to resolve:\n  1) Connect to Postgres as a superuser (e.g., psql -U postgres)\n  2) Grant privileges to your app DB user:\n     GRANT USAGE ON SCHEMA public TO <app_user>;
     GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO <app_user>;
     GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO <app_user>;
  3) Restart the backend.\n\nMake sure to NOT run permissive grants in production without review.\n');
      process.exit(1);
    }

    console.error('DB check error:', err);
    process.exit(1);
  }
}

// call this early during startup
checkDbPermissions().catch((e) => { console.error('DB permission check failed:', e); process.exit(1); });

Notes:
- Place it before `app.listen(...)` so failures prevent the app from starting silently.
- Optionally, make this check only run in development by wrapping with `if (process.env.NODE_ENV !== 'production')`.
