# Lottery Website (Mobile-First)

This project gives you:

- A public registration page (`/`) for First Name + Last Name
- A private organizer page (`/organizer`) to view participants and draw random winners
- Confetti celebration when winners are selected
- Database persistence with Supabase

## 1) Create Supabase Project

1. Open [Supabase](https://supabase.com/) and create an account.
2. Create a **new project**.
3. In Supabase, open **SQL Editor** and run this SQL:

```sql
create table if not exists participants (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text not null,
  created_at timestamptz not null default now()
);
```

4. Go to **Project Settings -> API** and copy:
   - Project URL
   - Service role key

## 2) Add Environment Variables

1. In this project folder, copy `.env.example` to `.env.local`
2. Put your real values in `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...
ORGANIZER_PASSCODE=your-private-password
```

`ORGANIZER_PASSCODE` is the secret password for your `/organizer` page.

## 3) Run Locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## 4) Deploy Online (Vercel)

1. Create an account at [Vercel](https://vercel.com/)
2. Click **Add New -> Project**
3. Import this `lottery-site` project
4. Add the same 3 environment variables in Vercel project settings
5. Deploy

After deployment, anyone can open your public website URL and register.

## Notes

- Keep your `SUPABASE_SERVICE_ROLE_KEY` secret. Never share it publicly.
- The organizer page is protected with `ORGANIZER_PASSCODE`.
