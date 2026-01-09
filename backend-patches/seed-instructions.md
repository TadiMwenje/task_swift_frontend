Seed and DB permission instructions

1) Run seed SQL (dev):

  psql -U <db_user> -d <db_name> -f db/seed-data.sql

Replace <db_user> and <db_name> with values from your `.env` (DB_USER, DB_NAME).

2) Ensure uuid-ossp extension is enabled (run as superuser if needed):

  psql -U postgres -d <db_name> -c "CREATE EXTENSION IF NOT EXISTS \"uuid-ossp\";"

3) Grant necessary privileges to app DB user if you encountered `permission denied` (Postgres 42501):

  -- as superuser (e.g., postgres):
  GRANT USAGE ON SCHEMA public TO <app_user>;
  GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO <app_user>;
  GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO <app_user>;

4) Add startup DB check snippet to backend:

  - Open `backend/src/server.ts` (or your entry file) and insert the code from `backend-patches/startup-db-check.md` before `app.listen(...)` so the app fails early with a friendly message if permissions are incorrect.

5) Quick verification:

  curl -i -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d '{"email":"admin@taskswift.com","password":"password123"}'

  (password123 is the seeded password for dev users)

6) Notes:

  - The seed uses bcrypt hashes for 'password123'. If you need different passwords, generate new hashes with `bcrypt`.
  - Don't apply permissive grants to production without reviewing security implications.
