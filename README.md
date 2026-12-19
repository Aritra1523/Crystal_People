# Crystal People (Lite)

Monthly performance check-ins. Next.js 14 (App Router) + Supabase + Gemini.

## Setup
1. Create a Supabase project and run `supabase/schema.sql` in the SQL editor (creates the table and seeds demo history).
2. `cp .env.example .env.local` and fill in `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` and `GEMINI_API_KEY` (free key: https://aistudio.google.com/apikey).
3. `npm install && npm run dev`
4. Deploy: import the repo into Vercel and add the same four env vars.

## Demo logins
- Manager: `manager` / `manager123`
- Employees: first name in lowercase / `crystal123` (e.g. `aarav`)

## How the AI is used
On the review form, the manager scores three areas and types rough notes. `POST /api/draft` sends the scores, notes and the employee's last 3 reviews to Gemini, which drafts a specific, trend-aware comment ("teamwork up from 3 to 4"). The manager edits and saves it. The AI never scores anyone and is told not to invent facts. If it fails or is rate-limited, the form keeps working.

## Design notes and known limits
- Reviews are unique per (employee, month) and scores are checked in both the API and the database.
- All DB and AI access happens in server routes; the service-role key and Gemini key never reach the browser. RLS is on with no public policies.
- Prototype auth: users are hardcoded and the API trusts an `x-user-id` header. Production should use Supabase Auth with row-level security.
