# Make Up Artist by Malak

Premium Expo / React Native application for Malak's makeup business in Morocco.

**Brand:** Make Up Artist by Malak  
**Tagline:** Enhancing Beauty, Creating Confidence.  
**Currency/time zone:** MAD · Africa/Casablanca  
**Phone / WhatsApp:** +212 679 338 997 · https://wa.me/212679338997  
**Instagram:** https://www.instagram.com/malak___makeup_artist/

## Implementation status

This repository is an actively developed application, not a finished production service. Current code includes:
- Expo SDK 54, React Native, TypeScript, Expo Router, EAS configuration and web export.
- Premium blush / rose / champagne customer UI with home, services, portfolio, booking request, profile and account sign-in/registration screens.
- French default language plus English, Arabic and Moroccan Darija translation resources; Arabic and Darija are marked RTL. Visual RTL/device QA is still required.
- Business contact links, MAD display, cash-at-appointment wording and prices shown as “Price on request”.
- Supabase client configured to fail safely into demo mode when public environment variables are absent.
- Supabase schema for profiles, services/translations, availability, blocked dates, appointments, status history, customer notes, cash payments, portfolio, reviews, notifications, device tokens and business settings.
- Authenticated appointment request RPC with server-side working-hours, blocked-date, minimum-notice and overlap checks; booking requires an authenticated customer and configured availability.
- Admin route with server-backed role check, appointment review/status actions and cash payment recording; service price/duration editor; weekly availability and blocked-date screens. Service durations remain unconfirmed until an administrator saves them, and weekly hours start closed until configured.
- Basic booking validation tests and GitHub Actions typecheck/test/web-export steps.

Still required before a production launch:
- Apply and validate the migrations on a real Supabase project; configure working hours, prices and actual service durations.
- Full portfolio image/category upload management, customer management, CSV exports, detailed calendar and reporting screens.
- Complete cancellation/rescheduling workflow and automatic booking/reminder notifications. Optional secured push-send and self-service account-deletion Edge Functions are provided under supabase/functions; deploy and test them before enabling in production.
- Full RTL, accessibility, device, integration and security QA; rate limiting/abuse controls and backup/retention policies.
- Replace sample gallery imagery with Malak-approved photos. Current remote gallery pictures are clearly demo placeholders.
- Complete the privacy and terms templates and obtain Moroccan legal/CNDP review.
- Set up verified app store assets, support email and production EAS project.

## Local setup

Use Node.js 20.19.4+ (Node 22 recommended).

```bash
git clone https://github.com/makeupartistbymalak-design/Malak.git
cd Malak
cp .env.example .env
npm install
npx expo start
```

Set public Supabase configuration in `.env`:

```env
EXPO_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
EXPO_PUBLIC_DEMO_MODE=false
```

Never put a Supabase service-role key in an Expo public variable or mobile bundle.

## Supabase setup

1. Create a Supabase project.
2. Apply migrations in order from `supabase/migrations` using the Supabase CLI or SQL editor. Deploy optional Edge Functions with `supabase functions deploy send-push` and `supabase functions deploy delete-account` after configuring Supabase secrets.
3. Add the URL and anon/publishable key to `.env`.
4. Create a customer account for Malak, then follow `supabase/ADMIN_SETUP.md` to promote that exact profile to administrator using trusted SQL.
5. Configure weekly availability and review seeded service durations. Set prices only after Malak confirms them.
6. Test a customer request and admin confirmation using separate customer/admin accounts.

Booking requests are not available until availability is configured. The customer must sign in. The app does not claim WhatsApp automation; contact links open WhatsApp directly.

## Tests and checks

```bash
npm run typecheck
npm test -- --runInBand
npx expo export --platform web
```

## Native builds

Install EAS CLI and authenticate:

```bash
npx eas-cli login
npx eas-cli build:configure
npm run eas:build:android
npm run eas:build:ios
```

The EAS preview profile creates an internal Android build suitable for APK distribution when configured accordingly. Production Android builds produce AAB by default. iOS builds require an Apple Developer account and signing setup. Follow Apple App Store and Google Play current review requirements before publication.

## Cloudflare Pages

Cloudflare Pages hosts the web export only; iOS and Android builds use EAS. Configure:
- Repository: `makeupartistbymalak-design/Malak`
- Production branch: `main`
- Build command: `npx expo export --platform web`
- Output directory: `dist`
- Node.js: 20.19.4+

See `CLOUDFLARE_DEPLOY.md`.

## Legal and privacy

See `docs/PRIVACY_POLICY_TEMPLATE.md` and `docs/TERMS_TEMPLATE.md`. They are drafts, not legal advice. Complete the business contact/address fields and obtain review for Moroccan Law 09-08 and applicable CNDP requirements before public release.
