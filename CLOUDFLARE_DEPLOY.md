# Cloudflare Pages deployment

This project is an Expo app. Cloudflare Pages can host its web export; Android/iOS builds remain Expo EAS builds.

## Pages settings
- Connect repository: makeupartistbymalak-design/Malak
- Production branch: main (or the repository's default branch)
- Build command: `npx expo export --platform web`
- Build output directory: `dist`
- Root directory: `/`
- Node.js: 20.19.4 or newer

## Environment variables
Add these in Cloudflare Pages → Settings → Environment variables:
- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`

Use the public/anon key only. Never put a Supabase service-role key or other secret in an `EXPO_PUBLIC_*` variable.

## Before launch
1. Create/configure the Supabase project and run the SQL migration in `supabase/migrations/`.
2. Replace the placeholder WhatsApp number and Instagram URL in the profile screen.
3. Review booking policies and configure admin authentication before exposing admin functionality.
4. Test the Pages preview deployment and booking flow.

## Mobile releases
Use Expo EAS for Android and iOS builds. Cloudflare Pages only hosts the web export.
