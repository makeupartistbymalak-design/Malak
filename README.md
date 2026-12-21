# Make Up Artist by Malak

Premium Expo / React Native starter for Malak's Moroccan makeup business. French is the default language; Arabic and Moroccan Darija use RTL direction metadata (the initial screens are translated, but full visual RTL mirroring still needs QA and polish). Currency is MAD. Timezone is Africa/Casablanca.

## Implementation status

Included: Expo SDK 54 / React Native / TypeScript / Expo Router; customer home, service catalogue, booking request form, portfolio placeholder gallery, profile/language selector and WhatsApp/Instagram/call links; French, Arabic, Moroccan Darija and English starter translations; Supabase client configuration with demo mode; PostgreSQL migration with core business tables and RLS; EAS build profiles and Cloudflare Pages web-export workflow template; basic catalogue tests.

Not yet production-complete: secure auth screens/password recovery, fully interactive availability calendar and slot picker, cancellation/rescheduling workflows, push notification delivery, admin CRUD/calendar/revenue/customer screens, storage upload UI, CSV export, account deletion endpoint, legal documents and complete RTL visual QA. Demo booking does not persist a booking; it prompts the customer to contact Malak. Production booking requires Supabase and a signed-in customer.

## Requirements and local setup

Node.js 20.19.4 or newer (Node 22 recommended).

```bash
cp .env.example .env
npm install
npx expo start
```

## Supabase

Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY in .env. Apply supabase/migrations/202612210001_initial_schema.sql. Never put the service_role key in the app. Create service records and configure availability before accepting live bookings.

## Cloudflare Pages

Cloudflare Pages hosts the exported web version, not native iOS/Android apps. Configure a Pages project named malak-makeup-web with Git integration. Build command: `npx expo export --platform web`; output directory: `dist`. EAS is used for native builds.

## Native builds

```bash
npx eas-cli login
npx eas-cli build:configure
npm run eas:build:android
npm run eas:build:ios
```

## Before launch

Replace placeholder gallery assets with Malak-approved portfolio images; confirm city/address, service prices, durations, travel fees and opening hours; complete booking validation and admin workflows; review Moroccan CNDP Law 09-08 privacy requirements; run device tests and accessibility checks.
