# 365 Adventures — Interview Studio

Browser voice interviews powered by VAPI, with unique candidate invite links managed in an admin UI (Supabase). End-of-call results continue to flow to your existing **VAPI → n8n** webhook.

## Features

- **Admin studio** (`/admin`) — sign in, create invites, copy/email unique links
- **Candidate links** (`/i/<token>`) — one link per candidate, validated against Supabase
- **365 Adventures UI** — branded interview experience
- **VAPI metadata** — `inviteToken`, email, name, and role title sent with each call (for n8n)

## Prerequisites

- Node.js 18+
- VAPI Public API key + Assistant ID
- Supabase project (URL + anon key)

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com)
2. **SQL Editor** → paste and run [`supabase/schema.sql`](./supabase/schema.sql)
3. **Authentication → Users** → add an admin user (email + password)
4. Copy **Project URL** and **anon public** key into env

## Environment

```powershell
copy .env.example .env
```

Fill in:

```
VITE_VAPI_PUBLIC_KEY=...
VITE_VAPI_ASSISTANT_ID=...
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=...
```

## Run locally

```powershell
npm install
npm run dev
```

- Home: `http://localhost:5173/`
- Admin: `http://localhost:5173/admin`
- Candidate: `http://localhost:5173/i/<token>` (created from Admin)

## How invites work

1. Admin signs in → creates invite (name, email, role, expiry)
2. Supabase stores a UUID `token`
3. Admin copies `https://your-host/i/<token>` or uses **Email**
4. Candidate opens link → app validates invite → starts VAPI call
5. On call end, invite is marked `completed`; VAPI still posts the full report to n8n

## Deploy (Vercel)

1. Push repo → import in Vercel
2. Set the four `VITE_*` env vars
3. Deploy (`vercel.json` handles SPA routes)

## VAPI Dashboard

Keep your Server URL pointed at n8n for `end-of-call-report`.

Enable client messages for live captions:

```json
{ "clientMessages": ["transcript", "speech-update"] }
```

Optional: in n8n, read `metadata.inviteToken` to match the Supabase invite row.
