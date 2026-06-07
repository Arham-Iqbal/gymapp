# IRON & ASH — Luxury Fitness Platform

One Expo codebase → **Android APK + Website + hidden Admin console**. Ultra-premium,
black & gold. Built on the demo-app playbook architecture (Expo SDK 52 / RN 0.76.9).

```
apps/mobile/     Expo app → APK + web + admin (all screens)
packages/data/   Shared catalog + types (SINGLE SOURCE OF TRUTH)
mock-api/        Express mock API for LOCAL dev (:4000)
api/             Vercel serverless mirror (production /api)
scripts/         fix-expo-hoisting, gen-api-data, gen-assets, vercel-build
vercel.json      One-project deploy (static site + /api + SPA rewrites)
```

## What's inside

**Storefront (app + web)**
- Cinematic landing page — hero, stats, facilities, signature classes, coaches,
  membership teaser, bestsellers, testimonials, final CTA, footer.
- Classes with category filter + booking via bottom-sheet modal.
- Elite trainers roster + rich trainer profiles.
- Membership pricing (monthly/yearly toggle, live discount).
- Shop with cart, product detail, checkout flow.
- Member dashboard: bookings, saved classes, streak stats, account.
- Offline-safe: the standalone APK works with bundled data, no server needed.

**Hidden Admin console** (`/admin`, web-only, staff login)
- Overview: KPIs, revenue bar chart, live ops.
- **App Controls** — live switches that drive the public app in real time:
  bookings on/off, store on/off, maintenance mode, announcement banner,
  membership discount %, featured plan.
- Members directory (searchable) + bookings table.

## Local dev (Windows / PowerShell)

```powershell
npm install        # postinstall fixes expo-router hoisting
npm run api        # terminal 1 → Express mock API (http://localhost:4000)
npm run web        # terminal 2 → Expo web dev server
```

If `npm run web` dies on a network check:
`$env:EXPO_NO_DEPENDENCY_VALIDATION=1; npm run web`

- Storefront: `/`  ·  Admin: `/admin`
- Admin demo login: `admin@ironandash.com` / `ironclad2024`

## Deploy the website (Vercel)

1. Push to GitHub → Vercel → Add New → Project → import the repo.
2. Leave build settings to `vercel.json` (don't override).
3. Set env vars: `EXPO_PUBLIC_ADMIN_EMAIL`, `EXPO_PUBLIC_ADMIN_PASSWORD`.
   **Do NOT set `EXPO_PUBLIC_API_URL`** (prod uses same-origin `/api`).

## Build the Android APK (EAS)

```powershell
npm install -g eas-cli
eas login
cd apps/mobile
eas init
eas build --platform android --profile preview   # → .apk download link
```

## Pre-ship ritual

```powershell
cd apps/mobile
npx expo install --check     # no version mismatches
npx tsc --noEmit             # exit 0
npx expo export -p web       # ends "Exported: dist"
```
