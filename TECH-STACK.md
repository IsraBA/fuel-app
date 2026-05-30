# 🛠️ Tech Stack

Short reference of the technical decisions for the fuel-tracking app.

## Stack Overview

| Layer | Choice | Notes |
|-------|--------|-------|
| **App** | Expo (React Native) | **Android only** for now; iOS later from the same code |
| **Backend** | Supabase | Managed BaaS — runs in production, no own server |
| **Database** | Postgres (Supabase) | Relational, fits the data model |
| **Auth** | Supabase Auth | Per-user data isolation |
| **Storage** | Supabase Storage | Stores the uploaded photos |
| **Server logic** | Supabase Edge Functions | Only for the AI call (hides the key) |
| **AI extraction** | Google Gemini API | Free tier; behind a modular adapter |

## Why these choices

- **Expo / React Native** — the location-based geofencing notification (the killer feature) needs native background location, which a web app can't do reliably. Expo gives camera, gallery, EXIF, geofencing, and push out of the box, and reuses existing JS/React knowledge.
- **Supabase** — full managed backend (DB + Auth + Storage + serverless functions). No server to host or maintain. Generous free tier, scales without re-architecting.
- **Gemini** — strong vision model with a real free tier (no credit card), good at structured JSON output and reading reflective LCD displays in Hebrew. Ideal for a single-user personal app.

## Security model

- **Gemini API key** → lives **only** in the Edge Function (server-side). Never in the client.
- **Supabase `anon` key** → public by design; safe in the app. Powerless without an authenticated user + RLS.
- **Supabase `service_role` key** → secret; never in the client.
- **RLS (Row Level Security)** → enabled on **every table** from day one. Rules enforced inside Postgres, so the `anon` key alone can't read others' data.

## AI Adapter (modularity)

Swapping AI providers must touch **exactly one file**.

- A single unified interface: `extractFuelData(images) → { km, liters, price, date }`.
- One adapter file per provider (e.g. `gemini.js`; later `claude.js` / `openai.js`).
- A config/selector decides the active adapter.
- All provider-specific logic (request format, prompt, response parsing) is sealed inside the adapter. The rest of the system (calculations, UI, DB) is unaffected by a provider switch.

## Data captured per fill-up

| Field | Source | Required |
|-------|--------|----------|
| Distance driven (trip meter) | Odometer photo | Yes |
| Liters | Pump photo | Yes |
| Price paid | Pump photo | Yes |
| Date/time | App = now; gallery = EXIF of last photo; fallback = now | Yes (always resolved) |

> Price-per-liter is **derived** (price ÷ liters), not extracted.

## Calculation model

Trip meter reset + full tank every fill-up → each fill-up is an independent event:

```
efficiency  = km ÷ liters            (km per liter)
cost/km     = price ÷ km
price/liter = price ÷ liters
```

## Status

- ✅ Gemini API key created
- ✅ Supabase project created (`Project URL` + `anon key` saved)

### Next steps
- ⬜ Project structure & architecture
- ⬜ DB schema (vehicles, fuel entries) + RLS
- ⬜ Storage bucket for photos
- ⬜ Edge Function for Gemini + key as secret
- ⬜ App build (UI, flow, calculations, charts)
