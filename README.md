# VAPI Interview Agent — Candidate Webpage

Browser-based voice interview UI connected to your VAPI Dashboard assistant via `@vapi-ai/web`.

## Prerequisites

- Node.js 18+ (you have v24)
- VAPI Public API key and Assistant ID in `.env.local`

## Setup

```powershell
cd c:\Users\Sameed\Desktop\VAPI_Interview_Agent
```

If `npm install` fails with an SSL certificate error on Windows:

```powershell
$env:NODE_OPTIONS="--use-system-ca"
npm install
```

Copy environment variables if needed:

```powershell
copy .env.example .env.local
```

Edit `.env.local` with your VAPI credentials.

## Run locally

```powershell
$env:NODE_OPTIONS="--use-system-ca"
npm run dev
```

Open `http://localhost:5173`, click **Begin Interview**, and allow microphone access.

## Build for production

```powershell
npm run build
npm run preview
```

Deploy the `dist/` folder to any static host (Vercel, Netlify, etc.) with HTTPS. Set `VITE_VAPI_PUBLIC_KEY` and `VITE_VAPI_ASSISTANT_ID` as environment variables on the host.

## VAPI Dashboard

Enable client messages on your assistant for live transcript in the UI:

```json
{ "clientMessages": ["transcript", "speech-update"] }
```

Interview results are stored in **VAPI Dashboard → Calls** until n8n integration is added.
