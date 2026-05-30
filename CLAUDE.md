# CLAUDE.md

Working rules and orientation for agents (and humans) on this project.
Read this first. For deeper context see [ARCHITECTURE.md](ARCHITECTURE.md),
[TECH-STACK.md](TECH-STACK.md), and [חזון-המוצר.md](חזון-המוצר.md) (product vision, Hebrew).

## What this project is

A fuel-tracking mobile app whose core magic is **"snap and forget"**: the user photographs
their trip odometer and the fuel pump, and AI extracts the data instead of manual entry.
Each fill-up records distance driven, liters, price, and date; the app then shows efficiency,
cost, trends, and insights. Built for personal use now, possibly public later.

## The stack

- **App:** Expo (React Native), TypeScript, Android only for now.
- **Backend:** Supabase (Postgres + Auth + Storage + Edge Functions).
- **AI extraction:** Google Gemini API, behind a modular adapter.

## Hard rules (non-negotiable)

1. **TypeScript only.** No plain JS files.
2. **Files ≤ 150 lines. Functions ≤ 20 lines.** Split before you exceed.
3. **Feature-based structure.** New domain code goes in `src/features/<domain>/`.
4. **One-way layering:** UI (dumb) → hooks/services (logic) → pure functions (calc) + data layer.
   - UI components hold no logic.
   - Calculations are pure: no React, no network, no side effects.
5. **Single source of truth for types.** Entity types live in `src/shared/types/`. Define once,
   import everywhere — including the Edge Function.
6. **Validate at boundaries with Zod.** Always validate AI output and external data against a
   schema. Invalid → leave the field empty → user fills it in.
7. **No direct outside access from features:**
   - DB access only through `src/shared/lib/supabase/`.
   - AI access only through `supabase/functions/extract-fuel-data/adapters/`.
8. **Features are islands.** Import other features only through their `index.ts` barrel, never
   reach into their internals.
9. **No magic numbers/strings.** Put them in `src/shared/constants/`.
10. **Path aliases (`@/`).** No deep relative imports (`../../../`).
11. **RLS on every table** from day one. No table ships without it.
12. **Secrets never in the client.** Gemini key lives only in the Edge Function. `.env.local`
    is gitignored. The Supabase `service_role` key never touches the app.
13. **Every screen handles loading / empty / error states.**
14. **Bilingual (He/En) + RTL/LTR + accessibility** from the start. See conventions below.
15. **Pure calculation functions must have tests** (`.test.ts` beside them).

## Styling, i18n & RTL conventions

These are battle-tested rules for this codebase — follow them exactly.

- **All user-facing text goes through i18n.** Use `useI18n().t('section.key')`; never hardcode
  strings. Add keys to both `src/shared/i18n/translations/en.ts` and `he.ts` (Hebrew is typed
  against the English shape, so both must stay in sync).
- **Never use raw `<Text>` or hardcoded colors.** Use `<Txt>` from `src/shared/ui` and
  `useTheme().colors` tokens. The app supports light/dark (system + manual override).
- **Direction is style-driven, not `I18nManager.forceRTL`.** `forceRTL` needs a native restart
  and is unreliable in Expo Go. `Screen` sets the `direction` style from `useI18n().isRTL`, and
  it cascades to children (flex rows flip automatically).
- **Align with logical flex, not `textAlign` left/right.** To align text/blocks to the start,
  use `alignItems: 'flex-start'` (or `'flex-end'`) on the container — these flip with `direction`.
  Avoid `textAlign: 'left'/'right'` and physical `marginLeft`/`Right`; use `start`/`end` and `gap`.
- **Numbers/money always read LTR.** The `Money` component forces `direction: 'ltr'` internally
  so amounts never reverse (e.g. `290.00`, not `00.290`), while still hugging the logical start.
- **Icons on fixed-color chips need an explicit `fg`.** `IconChip` derives icon color from the
  theme by default; on an always-white (or always-dark) background, pass `fg` so it stays correct
  in both light and dark modes.

## Where things live (navigation map)

| I need to change… | Go to |
|-------------------|-------|
| A fuel calculation (efficiency, cost, trends) | `src/features/stats/calculations/` |
| The AI provider / extraction prompt | `supabase/functions/extract-fuel-data/adapters/gemini.ts` |
| A database query | `src/shared/lib/supabase/` |
| The fuel-entry data shape | `src/shared/types/` + `src/shared/schemas/` |
| The capture / confirm flow | `src/features/capture/` |
| Charts & insights UI | `src/features/stats/` |
| A shared/generic component | `src/shared/ui/` |
| Colors / design tokens / theming | `src/shared/theme/` |
| Translations (He/En) | `src/shared/i18n/translations/` |
| A shared UI primitive | `src/shared/ui/` |
| DB schema or RLS policies | `supabase/migrations/` |
| A route / screen registration | `app/` |

## Common commands

> Expo SDK 54 (Expo Go compatible). Use `npx expo start -c` after dependency/SDK changes.

```
# install            npm install
# run (dev)          npx expo start            # add -c to clear Metro cache
# tests              npm test                  # vitest, pure calc/util layer
# type-check         npx tsc --noEmit
# lint               npm run lint
# format             npm run format
# deploy function    npx supabase functions deploy extract-fuel-data
```

## Don'ts

- ❌ Don't put API keys or secrets in app code.
- ❌ Don't put logic in UI components.
- ❌ Don't let a file or function exceed the limits — refactor instead.
- ❌ Don't access Supabase or the AI provider outside their dedicated layers.
- ❌ Don't reach into another feature's internals — use its barrel.
- ❌ Don't ship a table without RLS.
