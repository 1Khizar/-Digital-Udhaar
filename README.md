# Digital Udhaar

Digital Udhaar helps neighborhood shops record customer credit (udhaar), payments, and balances. The hackathon stack is Next.js + TypeScript, FastAPI + Python, Supabase Auth, and PostgreSQL.

## Team assignments

| Member | Responsibility | Status |
| --- | --- | --- |
| **Khizar (team lead)** | Repository/project foundation, Supabase schema and auth/security, shared API contract, integration and demo. Optional voice command only after the core flow works. | **Foundation implemented locally:** backend scaffold, token authentication, health/profile/shop foundation endpoints, database schema, environment examples, frontend Supabase/API helpers, and this README. Supabase project created; applying the SQL and end-to-end integration remain to do. |
| **Maida** | Next.js login/signup, shop and customer dashboards, transaction pages, shared UI components; connect pages to the shared API helper. | To do |
| **Bashir** | Shop/customer APIs: business management, memberships/join requests, dashboard summaries; integrate frontend with real data. | To do |
| **Saamia** | Shop/customer join flow UI, join code/QR display, requests list and approval UI. | To do |
| **Alisha** | Udhaar and payment APIs/forms/history, validation, and correct outstanding balance calculation. | To do |
| **Rabail** | Basic inventory UI and product listing/add/edit using product API routes if time permits. | To do |

## Shared contract and boundaries

- API base URL: `http://localhost:8000`; interactive docs: `http://localhost:8000/docs`.
- Frontend URL: `http://localhost:3000`.
- Database columns and API route names are defined in [docs/API_CONTRACTS.md](docs/API_CONTRACTS.md) and [backend/supabase/schema.sql](backend/supabase/schema.sql). Coordinate changes with Khizar before renaming shared fields/routes.
- Frontend sends the Supabase access token as `Authorization: Bearer <token>`; backend verifies it against Supabase Auth.
- The service-role key is backend-only. Never commit `.env`/`.env.local` or put service credentials in frontend code.
- Backend routes using the service client must check owner or active-membership access on every request. Do not trust IDs sent by the browser.

## Local setup

### 1. Create the Supabase project

The project is `https://tuhaezuaceipxpsxvxpc.supabase.co`. Enable email/password sign-in in Supabase. In the SQL Editor, run `backend/supabase/schema.sql`. The auth trigger creates a profile from signup metadata; signup must supply `full_name` and role metadata (`shopkeeper` or `customer`). The frontend uses the project URL and publishable key in `frontend/.env.local`. The backend needs the project URL, anon key, and service-role key in `backend/.env`; the service-role key is secret and belongs only in that backend file. Never commit it or put it in frontend configuration.

### 2. Run the backend (Windows PowerShell)

```powershell
cd backend
Copy-Item .env.example .env
# Fill in the Supabase values in .env before starting.
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Check `http://localhost:8000/health` for `{"status":"ok"}` and open `http://localhost:8000/docs` for API docs.

### 3. Run the frontend

The `frontend` directory currently contains shared Supabase and API helpers for the teamâ€™s Next.js app. Initialize the App Router app there if it is not already present:

```powershell
npx create-next-app@latest . --typescript --tailwind --app
npm install @supabase/supabase-js
Copy-Item .env.local.example .env.local
npm run dev
```

`frontend/.env.local` is already configured for this Supabase project. For a fresh checkout, copy `.env.local.example` to `.env.local`, then set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `NEXT_PUBLIC_API_URL`. Frontend runs at `http://localhost:3000`. If Next.js initialization asks whether to overwrite existing files, preserve the existing `lib` helpers.

## Current backend endpoints

- `GET /health` â€” liveness check.
- `GET /api/me` â€” authenticated user's profile.
- `PUT /api/me` â€” create/update own profile; role cannot be changed.
- `POST /api/businesses` â€” create the authenticated shopkeeper's shop.
- `GET /api/businesses/current` â€” get the authenticated shopkeeper's shop.

Other team members should implement their assigned routes against the shared contract. The database enforces basic row constraints; ownership and membership authorization must also be enforced in application routes.

## Git workflow

Use a feature branch per member (`feature/project-foundation`, `feature/frontend-pages`, `feature/business-customer-apis`, `feature/qr-customer-joining`, `feature/udhaar-payments`, `feature/inventory`). Push branches and open PRs for integration. Keep local environment files out of commits.

