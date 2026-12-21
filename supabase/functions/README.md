# Supabase Edge Functions

Deploy the optional administrator push sender:

```bash
supabase functions deploy send-push
```

Supabase supplies `SUPABASE_URL`, `SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY` to Edge Functions. Never copy the service-role key into the Expo app.

The function requires an authenticated administrator JWT and stores an in-app notification before sending Expo push messages. It is an explicit admin-send endpoint; automatic appointment event triggers and scheduled reminders still need to be wired and tested before launch.

Configure an EAS project ID in Expo app config before registering device push tokens. Test on physical iOS/Android devices; simulators and web do not provide the same push behavior.

Deploy authenticated self-service account deletion:

```bash
supabase functions deploy delete-account
```

The function verifies the caller's Supabase JWT and deletes only that authenticated user through the server-side admin API. Test retention obligations and foreign-key behavior before production release. Appointment/accounting records may need to be retained or anonymized under applicable law.
