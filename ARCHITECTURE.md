# 🏛️ Architecture

How the project is structured and why. Pair this with [TECH-STACK.md](TECH-STACK.md)
(technical choices) and [חזון-המוצר.md](חזון-המוצר.md) (product vision).

## Core principle: three layers, one-way flow

```
UI (dumb)  →  Hooks / Services (logic)  →  Pure functions (calc) + Data layer (Supabase / AI)
```

- **UI** holds no logic — it only renders and emits events.
- **Hooks / Services** hold logic, state, and network calls.
- **Pure functions** do calculations: input → output, no side effects.

This separation is what physically makes ≤20-line functions and ≤150-line files possible.

## Folder structure

```
fuel-app/
├── app/                          # Expo Router — thin route files only
│   ├── (auth)/                   #   auth screens
│   ├── (tabs)/                   #   main screens (home, history, stats)
│   └── capture.tsx               #   capture / confirm screen
│
├── src/
│   ├── features/                 # heart of the structure — one folder per domain
│   │   ├── capture/              #   photo capture + upload + run AI + confirm screen
│   │   │   ├── components/       #     dumb UI (ConfirmForm, PhotoPicker…)
│   │   │   ├── hooks/            #     useCapture, useExtraction…
│   │   │   ├── services/         #     calls Edge Function, reads EXIF
│   │   │   └── index.ts          #     public entry point (barrel)
│   │   │
│   │   ├── fuel/                 #   fuel entries: list, add, edit
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   └── services/
│   │   │
│   │   ├── stats/                #   charts, trends, insights
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   └── calculations/     #     ⭐ pure calculation functions + tests
│   │   │
│   │   ├── vehicles/             #   vehicle management (multi-vehicle later)
│   │   ├── auth/                 #   login / signup
│   │   └── geofence/             #   location-based notifications
│   │
│   ├── shared/                   # cross-feature code
│   │   ├── types/                #   ⭐ single source of truth (FuelEntry, Vehicle…)
│   │   ├── ui/                   #   generic components (Button, Card, Screen, EmptyState…)
│   │   ├── lib/
│   │   │   └── supabase/         #   ⭐ single Supabase access layer (client + queries)
│   │   ├── schemas/              #   ⭐ Zod schemas (AI output validation, forms)
│   │   ├── constants/            #   constants (table names, thresholds, "3 fill-ups"…)
│   │   ├── theme/                #   design system, RTL, colors (filled in design phase)
│   │   └── utils/                #   pure helpers (date/number formatting…)
│
├── supabase/                     # 🔐 server side (managed by Supabase)
│   ├── functions/
│   │   └── extract-fuel-data/    #   the single Edge Function
│   │       ├── index.ts          #     receives images → calls adapter → returns JSON
│   │       ├── adapters/
│   │       │   └── gemini.ts      #     ⭐ the ONLY file to change to swap AI provider
│   │       └── schema.ts          #     output validation (Zod, shared with app)
│   └── migrations/                #   DB schema + RLS as code (version-controlled)
│
├── CLAUDE.md                      # working rules + navigation map for agents
├── חזון-המוצר.md                  # product vision (Hebrew)
├── TECH-STACK.md                  # tech decisions
├── tsconfig.json                  # path aliases (@/…)
├── .eslintrc / prettier           # style + max-lines enforcement
└── .env.local                     # Supabase URL + anon key (gitignored!)
```

## Key architectural decisions

### 1. Thin `app/`, fat `features/`
Expo Router route files are just glue — they import a screen from a feature and render it.
All real code lives inside the feature. Navigation stays clean; features stay self-contained.

### 2. Each feature is an "island" with one entry point
Every feature exposes only what's needed through its `index.ts` barrel. Features never reach
into each other's internals — only through the barrel. This is modularity enforced structurally.

### 3. The data contract is defined once
`shared/types/fuel.ts` defines `FuelEntry`; `shared/schemas` defines the matching Zod schema.
The Edge Function imports the same schema. Change a field in one place → the compiler flags
everything else.

### 4. Calculations are isolated and pure
`features/stats/calculations/` takes `FuelEntry[]` and returns numbers / chart data. No Supabase,
no React, no side effects. Tests live next to them (`.test.ts`). This is the core that must never
have silent bugs.

### 5. Two adapter layers isolate the outside world
- `shared/lib/supabase/` — **all** DB access goes through here. No feature talks to Supabase directly.
- `supabase/functions/extract-fuel-data/adapters/gemini.ts` — **all** AI communication lives here.
  Swapping models = one file.

### 6. The "capture → confirm → save" flow crosses features cleanly
`capture` takes photos and runs AI → returns a draft `FuelEntry` → confirm screen (in `capture`) →
on confirm, calls a `fuel` service that writes to the DB via `shared/lib/supabase`.

## Data flow: a fill-up, end to end

```
1. User shoots/uploads 2 photos        → features/capture
2. Photos sent to Edge Function        → supabase/functions/extract-fuel-data
3. Edge Function calls Gemini adapter  → adapters/gemini.ts
4. Output validated (Zod)              → schema.ts
5. Draft FuelEntry returned to app     → features/capture (confirm screen)
6. User confirms / edits               → features/capture
7. Saved to DB                         → shared/lib/supabase
8. Stats recalculated & shown          → features/stats/calculations
```

## Security recap (see TECH-STACK.md for detail)

- Gemini key → only in the Edge Function.
- Supabase `anon` key → public by design, safe in the client.
- RLS enabled on every table from day one.
